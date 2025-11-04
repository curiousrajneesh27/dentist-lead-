export default function GoogleMap({ address, className = '' }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <div className="relative w-full h-full bg-gray-200 rounded-lg overflow-hidden shadow-lg">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d896403.2940741588!2d76.43357379515369!3d28.642486135386292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1762273049233!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Dental Office Location"
        />
        <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg max-w-xs">
          <div className="font-semibold text-gray-900 mb-1">
            Larchmont Dental Associates
          </div>
          <div className="text-sm text-gray-600">
            Delhi, India
          </div>
        </div>
      </div>
    </div>
  )
}