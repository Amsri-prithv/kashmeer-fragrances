import os
import json
import urllib.request
from flask import Flask, render_template, request, jsonify
from flask import send_from_directory
app = Flask(__name__)


@app.route('/google7e231b1c4927a065.html')
def google_verify():
    return send_from_directory(app.root_path, 'google7e231b1c4927a065.html')
@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/inquiry', methods=['POST'])
def handle_inquiry():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'message': 'No data provided'}), 400
        
        name = data.get('name')
        email = data.get('email')
        message = data.get('message')
        
        if not name or not email or not message:
            return jsonify({'success': False, 'message': 'Please fill all fields'}), 400
        
        # Forward the submission to FormSubmit to deliver email to prithivekasmeerfragrance@gmail.com
        payload = {
            'name': name,
            'email': email,
            'message': message
        }
        req_data = json.dumps(payload).encode('utf-8')
        req = urllib.request.Request(
            'https://formsubmit.co/ajax/prithivekasmeerfragrance@gmail.com',
            data=req_data,
            headers={
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                'Referer': 'https://kashmeer-landing.onrender.com'
            }
        )
        
        try:
            with urllib.request.urlopen(req, timeout=10) as response:
                resp_content = response.read().decode('utf-8')
                resp_data = json.loads(resp_content)
                success_status = resp_data.get('success')
                is_success = success_status in (True, 'true')
                
                if is_success:
                    return jsonify({
                        'success': True,
                        'message': f'Thank you, {name}! Your message has been sent successfully.'
                    })
                else:
                    return jsonify({
                        'success': False,
                        'message': resp_data.get('message', 'Failed to send your inquiry.')
                    }), 400
        except Exception as mail_err:
            print(f"Error sending email: {mail_err}")
            return jsonify({
                'success': False,
                'message': 'Failed to send your inquiry. Please try again later.'
            }), 500
            
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

if __name__ == '__main__':
    # Listen on all interfaces and read port from environment (Render standard)
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
