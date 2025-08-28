// Safety Detection Dashboard JavaScript

class SafetyDetectionDashboard {
    constructor() {
        this.apiBaseUrl = 'http://localhost:5000/api';
        this.currentModel = null;
        this.confidenceThreshold = 0.5;
        this.isStreaming = false;
        this.streamInterval = null;
        this.recentDetections = [];
        this.currentImageFile = null;
        this.currentVideoFile = null;
        
        this.initializeEventListeners();
        this.loadModels();
        this.checkHealth();
    }

    initializeEventListeners() {
        // Model selection
        document.getElementById('modelSelect').addEventListener('change', (e) => {
            this.loadModel(e.target.value);
        });

        // Confidence slider
        document.getElementById('confidenceSlider').addEventListener('input', (e) => {
            this.confidenceThreshold = parseFloat(e.target.value);
            document.getElementById('confidenceValue').textContent = e.target.value;
        });

        // Image upload
        this.setupImageUpload();
        
        // Video upload
        this.setupVideoUpload();
        
        // Real-time camera
        this.setupRealTimeCamera();
    }

    async checkHealth() {
        try {
            const response = await fetch(`${this.apiBaseUrl}/health`);
            const data = await response.json();
            
            const statusIndicator = document.getElementById('status-indicator');
            if (data.model_loaded) {
                statusIndicator.textContent = 'Connected';
                statusIndicator.parentElement.querySelector('.fas').className = 'fas fa-circle text-success me-1';
            } else {
                statusIndicator.textContent = 'Model Loading...';
                statusIndicator.parentElement.querySelector('.fas').className = 'fas fa-circle text-warning me-1';
            }
        } catch (error) {
            console.error('Health check failed:', error);
            document.getElementById('status-indicator').textContent = 'Disconnected';
            document.getElementById('status-indicator').parentElement.querySelector('.fas').className = 'fas fa-circle text-danger me-1';
        }
    }

    async loadModels() {
        try {
            const response = await fetch(`${this.apiBaseUrl}/models`);
            const data = await response.json();
            
            const modelSelect = document.getElementById('modelSelect');
            modelSelect.innerHTML = '<option value="">Select a model...</option>';
            
            data.models.forEach(model => {
                const option = document.createElement('option');
                option.value = model.path;
                option.textContent = model.name;
                modelSelect.appendChild(option);
            });
        } catch (error) {
            console.error('Failed to load models:', error);
        }
    }

    async loadModel(modelPath) {
        if (!modelPath) return;
        
        try {
            this.showLoading('Loading model...');
            
            const response = await fetch(`${this.apiBaseUrl}/load-model`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ model_path: modelPath })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.currentModel = modelPath;
                this.showNotification('Model loaded successfully!', 'success');
                this.checkHealth();
            } else {
                this.showNotification('Failed to load model', 'error');
            }
        } catch (error) {
            console.error('Error loading model:', error);
            this.showNotification('Error loading model', 'error');
        } finally {
            this.hideLoading();
        }
    }

    setupImageUpload() {
        const imageInput = document.getElementById('imageInput');
        const imageUploadArea = document.getElementById('imageUploadArea');
        const imagePreview = document.getElementById('imagePreview');
        const previewImg = document.getElementById('previewImg');
        const detectImageBtn = document.getElementById('detectImageBtn');
        const resetImageBtn = document.getElementById('resetImageBtn');

        // File input change
        imageInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.handleImageFile(file);
            }
        });

        // Drag and drop
        imageUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            imageUploadArea.classList.add('dragover');
        });

        imageUploadArea.addEventListener('dragleave', () => {
            imageUploadArea.classList.remove('dragover');
        });

        imageUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            imageUploadArea.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleImageFile(files[0]);
            }
        });

        // Click to upload
        imageUploadArea.addEventListener('click', () => {
            imageInput.click();
        });

        // Detect button
        detectImageBtn.addEventListener('click', () => {
            if (this.currentImageFile) {
                this.processImage(this.currentImageFile);
            } else {
                this.showNotification('Please select an image first', 'warning');
            }
        });

        // Reset button
        resetImageBtn.addEventListener('click', () => {
            this.resetImage();
        });
    }

    async handleImageFile(file) {
        if (!file.type.startsWith('image/')) {
            this.showNotification('Please select an image file', 'error');
            return;
        }

        // Store the file for later use
        this.currentImageFile = file;

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('previewImg').src = e.target.result;
            document.getElementById('imagePreview').style.display = 'block';
        };
        reader.readAsDataURL(file);

        // Clear previous results
        this.clearImageResults();
    }

    async processImage(file) {
        try {
            this.showLoading('Processing image...');
            
            const formData = new FormData();
            formData.append('image', file);
            formData.append('confidence', this.confidenceThreshold);

            const response = await fetch(`${this.apiBaseUrl}/detect/image`, {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                this.displayImageResults(data);
                this.updateStatistics(data.detections);
            } else {
                this.showNotification(data.error || 'Failed to process image', 'error');
            }
        } catch (error) {
            console.error('Error processing image:', error);
            this.showNotification('Error processing image', 'error');
        } finally {
            this.hideLoading();
        }
    }

    displayImageResults(data) {
        const imageResults = document.getElementById('imageResults');
        
        imageResults.innerHTML = `
            <div class="detection-result">
                <img src="data:image/jpeg;base64,${data.image}" alt="Detection Result" class="img-fluid">
                <div class="detection-stats">
                    <div class="detection-stat">
                        <h4>${data.total_detections}</h4>
                        <small>Total</small>
                    </div>
                    <div class="detection-stat">
                        <h4>${data.detections.filter(d => d.class === 'Helmet').length}</h4>
                        <small>Helmets</small>
                    </div>
                    <div class="detection-stat">
                        <h4>${data.detections.filter(d => d.class === 'Vest').length}</h4>
                        <small>Vests</small>
                    </div>
                </div>
            </div>
        `;
    }

    setupVideoUpload() {
        const videoInput = document.getElementById('videoInput');
        const videoUploadArea = document.getElementById('videoUploadArea');
        const videoPreview = document.getElementById('videoPreview');
        const previewVideo = document.getElementById('previewVideo');
        const detectVideoBtn = document.getElementById('detectVideoBtn');
        const resetVideoBtn = document.getElementById('resetVideoBtn');

        // File input change
        videoInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.handleVideoFile(file);
            }
        });

        // Drag and drop
        videoUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            videoUploadArea.classList.add('dragover');
        });

        videoUploadArea.addEventListener('dragleave', () => {
            videoUploadArea.classList.remove('dragover');
        });

        videoUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            videoUploadArea.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleVideoFile(files[0]);
            }
        });

        // Click to upload
        videoUploadArea.addEventListener('click', () => {
            videoInput.click();
        });

        // Detect button
        detectVideoBtn.addEventListener('click', () => {
            if (this.currentVideoFile) {
                this.processVideo(this.currentVideoFile);
            } else {
                this.showNotification('Please select a video first', 'warning');
            }
        });

        // Reset button
        resetVideoBtn.addEventListener('click', () => {
            this.resetVideo();
        });
    }

    async handleVideoFile(file) {
        if (!file.type.startsWith('video/')) {
            this.showNotification('Please select a video file', 'error');
            return;
        }

        // Store the file for later use
        this.currentVideoFile = file;

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('previewVideo').src = e.target.result;
            document.getElementById('videoPreview').style.display = 'block';
        };
        reader.readAsDataURL(file);

        // Clear previous results
        this.clearVideoResults();
    }

    async processVideo(file) {
        try {
            this.showLoading('Processing video...');
            this.showVideoProgress();
            
            const formData = new FormData();
            formData.append('video', file);
            formData.append('confidence', this.confidenceThreshold);

            const response = await fetch(`${this.apiBaseUrl}/detect/video`, {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                this.displayVideoResults(data);
            } else {
                this.showNotification(data.error || 'Failed to process video', 'error');
            }
        } catch (error) {
            console.error('Error processing video:', error);
            this.showNotification('Error processing video', 'error');
        } finally {
            this.hideLoading();
            this.hideVideoProgress();
        }
    }

    displayVideoResults(data) {
        const videoResults = document.getElementById('videoResults');
        
        videoResults.innerHTML = `
            <div class="detection-result">
                <video controls class="img-fluid">
                    <source src="${this.apiBaseUrl}/video/${data.output_path}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
                <div class="detection-stats">
                    <div class="detection-stat">
                        <h4>${data.frame_count}</h4>
                        <small>Frames</small>
                    </div>
                    <div class="detection-stat">
                        <h4>${data.total_detections}</h4>
                        <small>Detections</small>
                    </div>
                    <div class="detection-stat">
                        <h4>${data.fps}</h4>
                        <small>FPS</small>
                    </div>
                </div>
            </div>
        `;
    }

    setupRealTimeCamera() {
        const startCameraBtn = document.getElementById('startCameraBtn');
        const stopCameraBtn = document.getElementById('stopCameraBtn');
        const cameraFeed = document.getElementById('cameraFeed');
        const cameraStream = document.getElementById('cameraStream');
        const streamImg = document.getElementById('streamImg');

        startCameraBtn.addEventListener('click', () => {
            this.startRealTimeDetection();
        });

        stopCameraBtn.addEventListener('click', () => {
            this.stopRealTimeDetection();
        });
    }

    startRealTimeDetection() {
        if (this.isStreaming) return;

        // Get user media (camera)
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => {
                this.isStreaming = true;
                this.videoStream = stream;
                
                document.getElementById('cameraFeed').style.display = 'none';
                document.getElementById('cameraStream').style.display = 'block';

                // Create video element for camera feed
                const video = document.createElement('video');
                video.srcObject = stream;
                video.autoplay = true;
                video.style.display = 'none';
                document.body.appendChild(video);

                // Wait for video to load
                video.onloadedmetadata = () => {
                    const streamImg = document.getElementById('streamImg');
                    
                    // Create canvas for processing
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                    
                    // Function to capture and process frames
                    const processFrame = () => {
                        if (this.isStreaming) {
                            // Draw video frame to canvas
                            ctx.drawImage(video, 0, 0);
                            
                            // Convert to blob and send for detection
                            canvas.toBlob((blob) => {
                                this.sendFrameForDetection(blob);
                            }, 'image/jpeg', 0.8);
                            
                            // Update the displayed image
                            streamImg.src = canvas.toDataURL('image/jpeg');
                            
                            // Process next frame
                            setTimeout(processFrame, 1000); // Process every second
                        }
                    };
                    
                    processFrame();
                };
            })
            .catch(error => {
                console.error('Error accessing camera:', error);
                this.showNotification('Error accessing camera. Please check permissions.', 'error');
            });
    }

    stopRealTimeDetection() {
        if (!this.isStreaming) return;

        this.isStreaming = false;
        document.getElementById('cameraFeed').style.display = 'block';
        document.getElementById('cameraStream').style.display = 'none';

        // Stop video stream
        if (this.videoStream) {
            this.videoStream.getTracks().forEach(track => track.stop());
            this.videoStream = null;
        }

        // Remove video element
        const videoElements = document.querySelectorAll('video');
        videoElements.forEach(video => {
            if (video.srcObject) {
                video.remove();
            }
        });

        if (this.streamInterval) {
            clearInterval(this.streamInterval);
            this.streamInterval = null;
        }
    }

    updateLiveStatistics() {
        // Get current frame from camera and send for detection
        const streamImg = document.getElementById('streamImg');
        if (streamImg.src && streamImg.complete) {
            // Create a canvas to capture the current frame
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = streamImg.naturalWidth || 640;
            canvas.height = streamImg.naturalHeight || 480;
            
            // Draw the current frame
            ctx.drawImage(streamImg, 0, 0);
            
            // Convert to blob and send for detection
            canvas.toBlob((blob) => {
                this.sendFrameForDetection(blob);
            }, 'image/jpeg', 0.8);
        }
    }

    async sendFrameForDetection(imageBlob) {
        try {
            const formData = new FormData();
            formData.append('image', imageBlob, 'frame.jpg');
            formData.append('confidence', document.getElementById('confidenceSlider').value);

            const response = await fetch(`${this.apiBaseUrl}/detect/realtime`, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                if (data.success && data.detections) {
                    this.updateLiveStatisticsDisplay(data.detections);
                    this.drawBoundingBoxesOnStream(data.detections);
                }
            }
        } catch (error) {
            console.error('Error sending frame for detection:', error);
        }
    }

    updateLiveStatisticsDisplay(detections) {
        const total = detections.length;
        const helmets = detections.filter(d => d.class === 'Helmet').length;
        const vests = detections.filter(d => d.class === 'Vest').length;

        document.getElementById('liveTotalDetections').textContent = total;
        document.getElementById('liveHelmetCount').textContent = helmets;
        document.getElementById('liveVestCount').textContent = vests;

        // Add recent detections
        detections.forEach(detection => {
            this.addRecentDetection(detection.class, detection.confidence);
        });
    }

    drawBoundingBoxesOnStream(detections) {
        const streamImg = document.getElementById('streamImg');
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = streamImg.naturalWidth || 640;
        canvas.height = streamImg.naturalHeight || 480;
        
        // Draw the original image
        ctx.drawImage(streamImg, 0, 0);
        
        // Draw bounding boxes
        detections.forEach(detection => {
            const [x1, y1, x2, y2] = detection.bbox;
            const color = detection.class === 'Helmet' ? '#00ff00' : '#ffff00';
            
            // Draw rectangle
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
            
            // Draw label
            ctx.fillStyle = color;
            ctx.font = '14px Arial';
            ctx.fillText(`${detection.class} ${detection.confidence.toFixed(2)}`, x1, y1 - 5);
        });
        
        // Update the stream image with bounding boxes
        streamImg.src = canvas.toDataURL('image/jpeg');
    }

    addRecentDetection(className, confidence) {
        const recentDetections = document.getElementById('recentDetections');
        const detectionItem = document.createElement('div');
        detectionItem.className = `detection-item ${className.toLowerCase()}`;
        
        const time = new Date().toLocaleTimeString();
        detectionItem.innerHTML = `
            <span><i class="fas fa-${className === 'Helmet' ? 'hard-hat' : 'tshirt'} me-2"></i>${className}</span>
            <span class="detection-time">${time}</span>
        `;

        recentDetections.insertBefore(detectionItem, recentDetections.firstChild);

        // Keep only last 10 detections
        while (recentDetections.children.length > 10) {
            recentDetections.removeChild(recentDetections.lastChild);
        }
    }

    updateStatistics(detections) {
        const total = detections.length;
        const helmets = detections.filter(d => d.class === 'Helmet').length;
        const vests = detections.filter(d => d.class === 'Vest').length;

        document.getElementById('totalDetections').textContent = total;
        document.getElementById('helmetCount').textContent = helmets;
        document.getElementById('vestCount').textContent = vests;
    }

    showLoading(message = 'Loading...') {
        document.getElementById('loadingMessage').textContent = message;
        const modal = new bootstrap.Modal(document.getElementById('loadingModal'));
        modal.show();
    }

    hideLoading() {
        const modal = bootstrap.Modal.getInstance(document.getElementById('loadingModal'));
        if (modal) {
            modal.hide();
        }
    }

    showVideoProgress() {
        document.getElementById('videoProgress').style.display = 'block';
        const progressBar = document.querySelector('#videoProgress .progress-bar');
        progressBar.style.width = '0%';
        
        // Simulate progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }
            progressBar.style.width = progress + '%';
        }, 200);
    }

    hideVideoProgress() {
        document.getElementById('videoProgress').style.display = 'none';
    }

    resetImage() {
        // Clear file input
        document.getElementById('imageInput').value = '';
        
        // Clear stored file
        this.currentImageFile = null;
        
        // Hide preview
        document.getElementById('imagePreview').style.display = 'none';
        
        // Clear results
        this.clearImageResults();
        
        this.showNotification('Image reset successfully', 'success');
    }

    resetVideo() {
        // Clear file input
        document.getElementById('videoInput').value = '';
        
        // Clear stored file
        this.currentVideoFile = null;
        
        // Hide preview
        document.getElementById('videoPreview').style.display = 'none';
        
        // Clear results
        this.clearVideoResults();
        
        this.showNotification('Video reset successfully', 'success');
    }

    clearImageResults() {
        const imageResults = document.getElementById('imageResults');
        imageResults.innerHTML = `
            <i class="fas fa-image fa-3x text-muted mb-3"></i>
            <p>Upload an image to see detection results</p>
        `;
    }

    clearVideoResults() {
        const videoResults = document.getElementById('videoResults');
        videoResults.innerHTML = `
            <i class="fas fa-video fa-3x text-muted mb-3"></i>
            <p>Upload a video to see detection results</p>
        `;
        
        // Hide progress bar
        document.getElementById('videoProgress').style.display = 'none';
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SafetyDetectionDashboard();
});
