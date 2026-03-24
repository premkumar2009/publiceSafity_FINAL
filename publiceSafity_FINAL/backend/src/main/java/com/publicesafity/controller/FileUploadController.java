package com.publicesafity.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.ResponseEntity;
import org.springframework.http.MediaType;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

@RestController
@CrossOrigin
public class FileUploadController {
    private final Path uploadDir = Path.of("uploads","images");

    public FileUploadController(){
        try{
            Files.createDirectories(uploadDir);
        }catch(IOException e){
            throw new RuntimeException(e);
        }
    }

    @PostMapping("/api/upload")
    public ResponseEntity<String> upload(@RequestParam("file") MultipartFile file){
        System.out.println("[UPLOAD] received upload request");
        if(file==null || file.isEmpty()){
            System.out.println("[UPLOAD] file empty or null");
            return ResponseEntity.badRequest().body("");
        }
        // basic content-type check
        String ct = file.getContentType();
        System.out.println("[UPLOAD] content-type="+ct+" originalName="+file.getOriginalFilename()+" size="+file.getSize());
        if(ct!=null && !ct.startsWith("image/")){
            System.out.println("[UPLOAD] rejected non-image content-type: "+ct);
            return ResponseEntity.badRequest().body("");
        }
        String filename = System.currentTimeMillis() + "-" + file.getOriginalFilename().replaceAll("[^a-zA-Z0-9._-]","_");
        Path dest = uploadDir.resolve(filename);
        try{
            Files.copy(file.getInputStream(), dest, StandardCopyOption.REPLACE_EXISTING);
            System.out.println("[UPLOAD] saved -> "+dest.toAbsolutePath());
            return ResponseEntity.ok().body(filename);
        }catch(IOException ex){
            ex.printStackTrace();
            return ResponseEntity.status(500).body("");
        }
    }

    @GetMapping("/api/uploads/images/{filename}")
    public ResponseEntity<Resource> getImage(@PathVariable String filename){
        try{
            Path filepath = uploadDir.resolve(filename);
            if(!Files.exists(filepath)){
                return ResponseEntity.notFound().build();
            }
            Resource resource = new UrlResource(filepath.toUri());
            if(!resource.exists()){
                return ResponseEntity.notFound().build();
            }
            String contentType = Files.probeContentType(filepath);
            return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType != null ? contentType : "application/octet-stream"))
                .body(resource);
        }catch(Exception ex){
            return ResponseEntity.status(500).build();
        }
    }
}
