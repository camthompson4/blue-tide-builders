import fitz  # PyMuPDF
from PIL import Image
import io
from collections import Counter

def extract_colors_from_pdf(pdf_path):
    """Extract dominant colors from a PDF file."""
    try:
        # Open PDF document
        pdf_document = fitz.open(pdf_path)
        dominant_colors = []
        
        # Iterate through pages
        for page_num in range(len(pdf_document)):
            page = pdf_document[page_num]
            
            # Get page as an image
            pix = page.get_pixmap()
            img_data = pix.samples
            
            # Convert to PIL Image
            img = Image.frombytes("RGB", [pix.width, pix.height], img_data)
            
            # Resize image to reduce processing time
            img = img.resize((150, 150))
            
            # Get colors from image
            colors = img.getcolors(img.size[0] * img.size[1])
            
            if colors:
                # Sort colors by count
                colors = sorted(colors, key=lambda x: x[0], reverse=True)
                # Convert RGB to hex and take top 5
                hex_colors = ['#{:02x}{:02x}{:02x}'.format(r, g, b) 
                             for count, (r, g, b) in colors[:5]]
                dominant_colors.extend(hex_colors)
        
        return list(set(dominant_colors))  # Remove duplicates
        
    except Exception as e:
        return f"Error processing PDF: {str(e)}"

def detect_logo(pdf_path):
    """Attempt to detect and extract logo from PDF."""
    try:
        pdf_document = fitz.open(pdf_path)
        
        # Check first page for images
        page = pdf_document[0]
        image_list = page.get_images()
        
        if image_list:
            # Get first image
            img_index = 0
            base_image = pdf_document.extract_image(image_list[img_index][0])
            image_bytes = base_image["image"]
            
            # Save image
            image = Image.open(io.BytesIO(image_bytes))
            image.save("extracted_logo.png")
            return "Logo extracted and saved as 'extracted_logo.png'"
        
        return "No logo found in PDF"
        
    except Exception as e:
        return f"Error extracting logo: {str(e)}"

def analyze_pdf_branding(pdf_path):
    """Main function to analyze PDF for branding elements."""
    print("Analyzing PDF for branding elements...")
    
    # Extract colors
    print("\nExtracting color palette...")
    colors = extract_colors_from_pdf(pdf_path)
    print("Dominant colors found:")
    for color in colors:
        print(f"- {color}")
    
    # Detect logo
    print("\nAttempting to extract logo...")
    logo_result = detect_logo(pdf_path)
    print(logo_result)
    
    return {
        "colors": colors,
        "logo_status": logo_result
    }

if __name__ == "__main__":
    # Example usage
    pdf_path = "FILE_5667.pdf"
    results = analyze_pdf_branding(pdf_path) 