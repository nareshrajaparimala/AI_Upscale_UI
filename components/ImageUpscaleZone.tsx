"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useCallback, useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Download, X, Image as ImageIcon, Zap, CheckCircle, AlertCircle } from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import { Database } from "@/types/supabase";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface UpscaledImage {
  original: string;
  upscaled: string;
  filename: string;
  recordId?: number;
}

export default function ImageUpscaleZone() {
  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [currentProcessing, setCurrentProcessing] = useState<string>("");
  const [upscaledImages, setUpscaledImages] = useState<UpscaledImage[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const { toast } = useToast();

  // Get user ID from Supabase on component mount
  useEffect(() => {
    const supabase = createClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
    );

    const getUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user?.id) {
        setUserId(session.user.id);
      }
    };

    getUser();
  }, []);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const imageFiles = acceptedFiles.filter(file => 
        file.type.startsWith('image/')
      );

      if (imageFiles.length !== acceptedFiles.length) {
        toast({
          title: "Invalid files",
          description: "Only image files are allowed.",
          duration: 5000,
        });
      }

      if (imageFiles.length + files.length > 10) {
        toast({
          title: "Too many images",
          description: "You can only upload up to 10 images at once.",
          duration: 5000,
        });
        return;
      }

      const totalSize = files.reduce((acc, file) => acc + file.size, 0);
      const newSize = imageFiles.reduce((acc, file) => acc + file.size, 0);

      if (totalSize + newSize > 50 * 1024 * 1024) {
        toast({
          title: "Files too large",
          description: "Total file size cannot exceed 50MB.",
          duration: 5000,
        });
        return;
      }

      setFiles([...files, ...imageFiles]);
      toast({
        title: "Images added",
        description: `${imageFiles.length} image(s) ready for upscaling.`,
        duration: 3000,
      });
    },
    [files, toast]
  );

  const removeFile = useCallback(
    (file: File) => {
      setFiles(files.filter((f) => f.name !== file.name));
    },
    [files]
  );

  const upscaleImages = useCallback(async () => {
    if (files.length === 0) return;

    setIsLoading(true);
    setProgress(0);
    const results: UpscaledImage[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setCurrentProcessing(file.name);
        setProgress((i / files.length) * 100);

        // Convert file to base64
        const base64 = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });

        // Call upscale API with base64 data and userId
        const response = await fetch("/api/upscale", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            imageData: base64,
            filename: file.name,
            userId: userId, // Include user ID for storing in Supabase
          }),
        });

        if (!response.ok) {
          throw new Error(`Failed to upscale ${file.name}`);
        }

        const result = await response.json();
        results.push({
          original: base64,
          upscaled: result.upscaledUrl,
          filename: file.name,
          recordId: result.recordId, // Store the Supabase record ID
        });
        
        setProgress(((i + 1) / files.length) * 100);
      }

      setUpscaledImages(results);
      setCurrentProcessing("");
      toast({
        title: "Upscaling complete!",
        description: `Successfully upscaled ${results.length} image(s).`,
        duration: 5000,
      });
    } catch (error) {
      console.error("Upscaling error:", error);
      toast({
        title: "Upscaling failed",
        description: "Something went wrong during upscaling. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
      setProgress(0);
      setCurrentProcessing("");
    }
  }, [files, userId, toast]);

  const downloadImage = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `upscaled_${filename}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      toast({
        title: "Download failed",
        description: "Could not download the image.",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp", ".bmp", ".tiff"],
    },
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Upload Zone */}
      <motion.div
        {...getRootProps()}
        className={cn(
          "relative rounded-2xl cursor-pointer transition-all duration-300",
          "border-2 border-dashed p-6 sm:p-8 md:p-12",
          isDragActive 
            ? "border-primary bg-primary/5 scale-[1.02]" 
            : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/30"
        )}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <input {...getInputProps()} />
        
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        <AnimatePresence mode="wait">
          {isDragActive ? (
            <motion.div
              key="drag-active"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="relative">
                <Upload className="w-12 h-12 sm:w-16 sm:h-16 text-primary animate-bounce" />
                <div className="absolute inset-0 w-12 h-12 sm:w-16 sm:h-16 bg-primary/20 rounded-full blur-xl animate-pulse" />
              </div>
              <div>
                <p className="text-lg sm:text-xl font-semibold text-primary mb-2">
                  Drop your images here!
                </p>
                <p className="text-sm text-muted-foreground">
                  Release to start uploading
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="drag-inactive"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center justify-center text-center space-y-4 sm:space-y-6"
            >
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                  <ImageIcon className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                </div>
                <motion.div
                  className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-accent to-secondary rounded-full flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <Zap className="w-3 h-3 text-white" />
                </motion.div>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                  Upload Images to Upscale
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Drag & drop your images here, or click to browse and select files
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <Badge variant="outline" className="text-xs">
                  PNG, JPG, WebP
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Max 50MB total
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Up to 10 files
                </Badge>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Selected Files */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                Selected Images ({files.length})
              </h3>
              <Badge variant="outline" className="text-xs sm:text-sm">
                {(files.reduce((acc, file) => acc + file.size, 0) / (1024 * 1024)).toFixed(1)} MB
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
              {files.map((file, index) => (
                <motion.div
                  key={file.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group glass-card p-2 hover:shadow-lg transition-all duration-200"
                >
                  <div className="aspect-square rounded-lg overflow-hidden mb-2">
                    <img
                      src={URL.createObjectURL(file)}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-110"
                      alt="Preview"
                    />
                  </div>
                  
                  <Button
                    variant="destructive"
                    size="sm"
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                    onClick={() => removeFile(file)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                  
                  <p className="text-2xs sm:text-xs text-center text-muted-foreground truncate px-1">
                    {file.name}
                  </p>
                  <p className="text-2xs text-center text-muted-foreground">
                    {(file.size / (1024 * 1024)).toFixed(1)} MB
                  </p>
                </motion.div>
              ))}
            </div>
            
            {/* Processing Progress */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3 p-4 sm:p-6 glass-card"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Processing: {currentProcessing}
                  </span>
                  <span className="font-medium text-primary">
                    {Math.round(progress)}%
                  </span>
                </div>
                <Progress value={progress} className="h-2" />
                <div className="flex items-center justify-center text-xs text-muted-foreground">
                  <Zap className="w-3 h-3 mr-1 animate-pulse" />
                  AI is enhancing your images...
                </div>
              </motion.div>
            )}
            
            {/* Upscale Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                onClick={upscaleImages} 
                className="w-full btn-gradient text-base font-semibold py-4 h-auto" 
                disabled={isLoading}
                size="lg"
              >
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <Zap className="w-4 h-4" />
                    </motion.div>
                    Processing Images...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 w-4 h-4" />
                    Upscale {files.length} Image{files.length > 1 ? 's' : ''}
                  </>
                )}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {upscaledImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-semibold text-foreground flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                Upscaled Results
              </h3>
              <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
                {upscaledImages.length} Enhanced
              </Badge>
            </div>
            
            <div className="grid gap-4 sm:gap-6">
              {upscaledImages.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-4 sm:p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground truncate flex-1 mr-4">
                      {result.filename}
                    </h4>
                    <Badge variant="outline" className="text-xs">
                      Enhanced
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    {/* Original */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted-foreground">Original</p>
                        <Badge variant="outline" className="text-xs">
                          Standard Quality
                        </Badge>
                      </div>
                      <div className="relative group rounded-xl overflow-hidden">
                        <img
                          src={result.original}
                          className="w-full h-48 sm:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                          alt="Original"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                    
                    {/* Upscaled */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted-foreground">AI Enhanced</p>
                        <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs">
                          4K Quality
                        </Badge>
                      </div>
                      <div className="relative group rounded-xl overflow-hidden">
                        <img
                          src={result.upscaled}
                          className="w-full h-48 sm:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                          alt="Upscaled"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <motion.div
                          className="absolute top-3 right-3 bg-green-500 text-white rounded-full p-1.5"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.5, type: "spring" }}
                        >
                          <CheckCircle className="w-3 h-3" />
                        </motion.div>
                      </div>
                      
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          onClick={() => downloadImage(result.upscaled, result.filename)}
                          className="w-full btn-gradient font-semibold"
                          size="lg"
                        >
                          <Download className="mr-2 w-4 h-4" />
                          Download Enhanced Image
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}