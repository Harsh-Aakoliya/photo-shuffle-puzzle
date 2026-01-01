declare module 'expo-image-picker' {
  export type PermissionStatus = 'undetermined' | 'granted' | 'denied';

  export type MediaTypeOptionsType = 'Images' | 'Videos' | 'All';
  export const MediaTypeOptions: {
    Images: 'Images';
    Videos: 'Videos';
    All: 'All';
  };

  export type ImagePickerAsset = {
    uri: string;
    width?: number;
    height?: number;
    fileName?: string;
    duration?: number;
    type?: string;
    exif?: Record<string, unknown>;
  };

  export type ImagePickerResult = {
    canceled?: boolean;
    cancelled?: boolean;
    assets?: ImagePickerAsset[];
  };

  export type ImagePickerOptions = {
    mediaTypes?: MediaTypeOptionsType | typeof MediaTypeOptions[keyof typeof MediaTypeOptions];
    allowsEditing?: boolean;
    quality?: number;
  };

  export function requestMediaLibraryPermissionsAsync(): Promise<{
    status: PermissionStatus;
    granted: boolean;
    canAskAgain: boolean;
  }>;

  export function launchImageLibraryAsync(
    options?: ImagePickerOptions,
  ): Promise<ImagePickerResult>;
}

