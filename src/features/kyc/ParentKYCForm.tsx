'use client';

import React, { useState } from 'react';
import { Camera, MapPin, Phone, UserPlus, School } from 'lucide-react';
import { Button, Input } from '@/components';
import type { ParentKYC, ChildProfile } from '@/types';

interface ParentKYCFormProps {
  onSubmit: (kyc: Partial<ParentKYC>, children: Partial<ChildProfile>[]) => Promise<void>;
}

const ParentKYCForm: React.FC<ParentKYCFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<Partial<ParentKYC>>({
    status: 'pending',
  });
  const [children, setChildren] = useState<Partial<ChildProfile>[]>([
    { name: '', grade: '', schoolName: '', dateOfBirth: '' },
  ]);
  const [uploading, setUploading] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formDataObj = new FormData();
      formDataObj.append('file', file);
      formDataObj.append('type', 'profile_photo');

      const response = await fetch('/api/upload/profile', {
        method: 'POST',
        body: formDataObj,
      });

      if (!response.ok) throw new Error('Upload failed');

      const { url } = await response.json();
      setFormData((prev) => ({ ...prev, profilePhoto: url }));
    } catch (err) {
      console.error('Upload error:', err);
      alert('Failed to upload photo');
    } finally {
      setUploading(false);
    }
  };

  const addChild = () => {
    setChildren([
      ...children,
      { name: '', grade: '', schoolName: '', dateOfBirth: '' },
    ]);
  };

  const removeChild = (index: number) => {
    setChildren(children.filter((_, i) => i !== index));
  };

  const updateChild = (index: number, field: keyof ChildProfile, value: string) => {
    const updated = [...children];
    updated[index] = { ...updated[index], [field]: value };
    setChildren(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.profilePhoto) {
      alert('Please upload a profile photo');
      return;
    }

    if (!formData.homeAddress || !formData.homeLandmark) {
      alert('Please provide your home address and landmark');
      return;
    }

    const validChildren = children.filter((child) => child.name && child.grade);
    if (validChildren.length === 0) {
      alert('Please add at least one child');
      return;
    }

    await onSubmit(formData, validChildren);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <UserPlus className="mx-auto mb-4 text-blue-600" size={48} />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Parent Profile</h2>
        <p className="text-gray-600">
          Complete your profile to start tracking your children
        </p>
      </div>

      {/* Profile Photo */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Profile Photo <span className="text-red-600">*</span>
        </label>

        {formData.profilePhoto ? (
          <div className="relative w-32 h-32 mx-auto">
            <img
              src={formData.profilePhoto}
              alt="Profile"
              className="w-full h-full object-cover rounded-full border-4 border-blue-500"
            />
            <button
              type="button"
              onClick={() => setFormData({ ...formData, profilePhoto: '' })}
              className="absolute bottom-0 right-0 bg-red-600 text-white rounded-full p-2 hover:bg-red-700"
            >
              ×
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center w-32 h-32 mx-auto border-2 border-dashed border-gray-300 rounded-full cursor-pointer hover:border-blue-500 hover:bg-blue-50">
            <Camera className="text-gray-400" size={32} />
            <span className="text-xs text-gray-500 mt-2">Upload</span>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handlePhotoUpload}
              disabled={uploading}
            />
          </label>
        )}
      </div>

      {/* Home Address */}
      <Input
        label="Home Address"
        type="text"
        placeholder="123 Main Street, Soweto"
        value={formData.homeAddress || ''}
        onChange={(e) => setFormData({ ...formData, homeAddress: e.target.value })}
        icon={<MapPin size={20} />}
        required
      />

      <Input
        label="Home Landmark (Kasi Location)"
        type="text"
        placeholder="After the robot near Uncle Joe's Tuckshop"
        value={formData.homeLandmark || ''}
        onChange={(e) => setFormData({ ...formData, homeLandmark: e.target.value })}
        icon={<MapPin size={20} />}
        required
      />

      <Input
        label="School Name"
        type="text"
        placeholder="Soweto Primary School"
        value={formData.schoolName || ''}
        onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
        icon={<School size={20} />}
        required
      />

      {/* Emergency Contact */}
      <Input
        label="Emergency Contact Name"
        type="text"
        placeholder="Gogo Thandi"
        value={formData.emergencyContactName || ''}
        onChange={(e) =>
          setFormData({ ...formData, emergencyContactName: e.target.value })
        }
        required
      />

      <Input
        label="Emergency Contact Phone"
        type="tel"
        placeholder="+27 XX XXX XXXX"
        value={formData.emergencyContact || ''}
        onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
        icon={<Phone size={20} />}
        required
      />

      <Input
        label="Alternative Pickup Person (Optional)"
        type="text"
        placeholder="Auntie Nomsa"
        value={formData.alternativePickup || ''}
        onChange={(e) =>
          setFormData({ ...formData, alternativePickup: e.target.value })
        }
      />

      {/* Children Profiles */}
      <div className="border-t-2 border-gray-200 pt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">Children Profiles</h3>
          <Button type="button" onClick={addChild} className="text-sm">
            + Add Child
          </Button>
        </div>

        {children.map((child, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-lg p-4 mb-4 border-2 border-gray-200"
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold text-gray-700">Child {index + 1}</h4>
              {children.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeChild(index)}
                  className="text-red-600 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="space-y-3">
              <Input
                label="Full Name"
                type="text"
                placeholder="Sipho Mthembu"
                value={child.name || ''}
                onChange={(e) => updateChild(index, 'name', e.target.value)}
                required
              />

              <Input
                label="Grade"
                type="text"
                placeholder="Grade 5"
                value={child.grade || ''}
                onChange={(e) => updateChild(index, 'grade', e.target.value)}
                required
              />

              <Input
                label="School Name"
                type="text"
                placeholder="Soweto Primary School"
                value={child.schoolName || ''}
                onChange={(e) => updateChild(index, 'schoolName', e.target.value)}
                required
              />

              <Input
                label="Date of Birth"
                type="date"
                value={child.dateOfBirth || ''}
                onChange={(e) => updateChild(index, 'dateOfBirth', e.target.value)}
                required
              />
            </div>
          </div>
        ))}
      </div>

      <Button type="submit" className="w-full" isLoading={uploading}>
        Complete Profile
      </Button>
    </form>
  );
};

export default ParentKYCForm;

