'use client';

import React, { useState } from 'react';
import { Camera, Upload, FileText, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { Button, Input } from '@/components';
import type { DriverKYC } from '@/types';

interface DriverKYCFormProps {
  onSubmit: (kyc: Partial<DriverKYC>) => Promise<void>;
}

const DriverKYCForm: React.FC<DriverKYCFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<Partial<DriverKYC>>({
    status: 'pending',
  });
  const [uploading, setUploading] = useState(false);
  const [previews, setPreviews] = useState<Record<string, string>>({});

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof DriverKYC
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews((prev) => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);

      // Upload to server/storage
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', field);

      const response = await fetch('/api/upload/kyc', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed');

      const { url } = await response.json();
      setFormData((prev) => ({ ...prev, [field]: url }));
    } catch (err) {
      console.error('Upload error:', err);
      alert('Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.pdpDocument || !formData.vehicleLicense || !formData.idDocument) {
      alert('Please upload all required documents');
      return;
    }

    if (!formData.pdpExpiry || !formData.vehicleLicenseExpiry) {
      alert('Please enter document expiry dates');
      return;
    }

    await onSubmit({
      ...formData,
      submittedAt: new Date().toISOString(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <FileText className="mx-auto mb-4 text-yellow-600" size={48} />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Driver Verification</h2>
        <p className="text-gray-600">
          Upload your documents to get verified and start earning
        </p>
      </div>

      {/* PDP Upload */}
      <DocumentUploadField
        label="Professional Driving Permit (PDP)"
        field="pdpDocument"
        preview={previews.pdpDocument}
        onUpload={(e) => handleFileUpload(e, 'pdpDocument')}
        uploading={uploading}
        required
      />

      <Input
        label="PDP Expiry Date"
        type="date"
        value={formData.pdpExpiry || ''}
        onChange={(e) => setFormData({ ...formData, pdpExpiry: e.target.value })}
        required
      />

      {/* Vehicle License Upload */}
      <DocumentUploadField
        label="Vehicle License Disc"
        field="vehicleLicense"
        preview={previews.vehicleLicense}
        onUpload={(e) => handleFileUpload(e, 'vehicleLicense')}
        uploading={uploading}
        required
      />

      <Input
        label="Vehicle License Expiry Date"
        type="date"
        value={formData.vehicleLicenseExpiry || ''}
        onChange={(e) =>
          setFormData({ ...formData, vehicleLicenseExpiry: e.target.value })
        }
        required
      />

      <Input
        label="Vehicle Registration Number"
        type="text"
        placeholder="CA 123-456"
        value={formData.vehicleRegistration || ''}
        onChange={(e) =>
          setFormData({ ...formData, vehicleRegistration: e.target.value })
        }
        required
      />

      {/* ID Document Upload */}
      <DocumentUploadField
        label="South African ID / Passport"
        field="idDocument"
        preview={previews.idDocument}
        onUpload={(e) => handleFileUpload(e, 'idDocument')}
        uploading={uploading}
        required
      />

      <Input
        label="ID Number"
        type="text"
        placeholder="YYMMDD XXXX XXX"
        value={formData.idNumber || ''}
        onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
        required
      />

      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
        <div className="flex items-start">
          <CheckCircle className="text-blue-600 mr-3 flex-shrink-0" size={20} />
          <div className="text-sm text-gray-700">
            <p className="font-semibold mb-1">What happens next?</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Our team reviews your documents (24-48 hours)</li>
              <li>You'll receive a WhatsApp notification</li>
              <li>Once approved, you can start accepting trips</li>
            </ul>
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full" isLoading={uploading}>
        Submit for Verification
      </Button>
    </form>
  );
};

interface DocumentUploadFieldProps {
  label: string;
  field: string;
  preview?: string;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  uploading: boolean;
  required?: boolean;
}

const DocumentUploadField: React.FC<DocumentUploadFieldProps> = ({
  label,
  field,
  preview,
  onUpload,
  uploading,
  required,
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-600">*</span>}
      </label>

      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt={label}
            className="w-full h-48 object-cover rounded-lg border-2 border-green-500"
          />
          <div className="absolute top-2 right-2 bg-green-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
            <CheckCircle size={16} />
            Uploaded
          </div>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-yellow-500 hover:bg-yellow-50 transition-all">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="text-gray-400 mb-3" size={40} />
            <p className="mb-2 text-sm text-gray-600 font-medium">
              Click to upload or drag and drop
            </p>
            <p className="text-xs text-gray-500">PNG, JPG or PDF (Max 5MB)</p>
          </div>
          <input
            type="file"
            className="hidden"
            accept="image/*,.pdf"
            onChange={onUpload}
            disabled={uploading}
          />
        </label>
      )}
    </div>
  );
};

export default DriverKYCForm;

