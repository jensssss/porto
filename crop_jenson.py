from PIL import Image
import os

input_path = 'public/jenson-sofa.png'
output_path = 'public/jenson-sofa-cropped.png'

if os.path.exists(input_path):
    img = Image.open(input_path)
    width, height = img.size
    print(f"Original size: {width}x{height}")
    
    # Crop top 300 pixels
    # box = (left, upper, right, lower)
    # To crop top, we start 'upper' at 300, and go to 'lower' at height
    # Valid? No, crop box is relative to the original image.
    # We want to KEEP the bottom part.
    # So we want the box from (0, 300) to (width, height).
    
    crop_pixels = 300
    if height > crop_pixels:
        box = (0, crop_pixels, width, height)
        cropped_img = img.crop(box)
        cropped_img.save(output_path)
        print(f"Saved cropped image to {output_path}")
        print(f"New size: {cropped_img.size}")
    else:
        print("Image too small to crop that much.")
else:
    print("Input file not found.")
