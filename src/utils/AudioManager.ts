// Audio Manager for Digital Lookbook
export class AudioManager {
  private audioContext: AudioContext | null = null;
  private sounds: Map<string, AudioBuffer> = new Map();
  private isEnabled: boolean = true;
  private masterVolume: number = 0.3;

  constructor() {
    this.initializeAudioContext();
  }

  private async initializeAudioContext() {
    // Check if we're running in browser environment
    if (typeof window === 'undefined') {
      console.log('Server-side rendering detected, skipping AudioContext initialization');
      return;
    }

    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Resume audio context on user interaction (required by browsers)
      const resumeAudio = () => {
        if (this.audioContext?.state === 'suspended') {
          this.audioContext.resume();
        }
      };

      document.addEventListener('click', resumeAudio, { once: true });
      document.addEventListener('keydown', resumeAudio, { once: true });
      
      // Preload sounds
      await this.preloadSounds();
    } catch (error) {
      console.warn('AudioContext not supported:', error);
    }
  }

  private async preloadSounds() {
    // Lazy loading - chỉ tạo sounds khi cần thiết để tiết kiệm memory
    // Sounds sẽ được tạo on-demand trong playSound method
  }
  
  private async createSoundIfNotExists(soundName: string): Promise<AudioBuffer | null> {
    if (this.sounds.has(soundName)) {
      return this.sounds.get(soundName)!;
    }
    
    let soundBuffer: AudioBuffer;
    try {
      switch (soundName) {
        case 'pageFlip':
          soundBuffer = await this.generatePageFlipSound();
          break;
        case 'buttonHover':
          soundBuffer = await this.generateButtonHoverSound();
          break;
        case 'buttonClick':
          soundBuffer = await this.generateButtonClickSound();
          break;
        default:
          return null;
      }
      this.sounds.set(soundName, soundBuffer);
      return soundBuffer;
    } catch (error) {
      console.warn(`Failed to create sound ${soundName}:`, error);
      return null;
    }
  }

  private async generatePageFlipSound(): Promise<AudioBuffer> {
    if (!this.audioContext) throw new Error('AudioContext not available');

    const sampleRate = this.audioContext.sampleRate;
    const duration = 0.3;
    const buffer = this.audioContext.createBuffer(1, sampleRate * duration, sampleRate);
    const data = buffer.getChannelData(0);

    // Generate a realistic page flip sound with multiple frequency components
    for (let i = 0; i < data.length; i++) {
      const t = i / sampleRate;
      const envelope = Math.exp(-t * 8); // Decay envelope
      
      // Multiple frequency components for realistic paper sound
      const noise = (Math.random() * 2 - 1) * 0.1;
      const crackle = Math.sin(t * 800) * Math.exp(-t * 15) * 0.2;
      const whoosh = Math.sin(t * 200) * Math.exp(-t * 5) * 0.3;
      
      data[i] = (noise + crackle + whoosh) * envelope;
    }

    return buffer;
  }

  private async generateButtonHoverSound(): Promise<AudioBuffer> {
    if (!this.audioContext) throw new Error('AudioContext not available');

    const sampleRate = this.audioContext.sampleRate;
    const duration = 0.1;
    const buffer = this.audioContext.createBuffer(1, sampleRate * duration, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
      const t = i / sampleRate;
      const envelope = Math.exp(-t * 20);
      const tone = Math.sin(t * 800 * Math.PI * 2);
      
      data[i] = tone * envelope * 0.1;
    }

    return buffer;
  }

  private async generateButtonClickSound(): Promise<AudioBuffer> {
    if (!this.audioContext) throw new Error('AudioContext not available');

    const sampleRate = this.audioContext.sampleRate;
    const duration = 0.15;
    const buffer = this.audioContext.createBuffer(1, sampleRate * duration, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
      const t = i / sampleRate;
      const envelope = Math.exp(-t * 15);
      const click = Math.sin(t * 1200 * Math.PI * 2) + Math.sin(t * 800 * Math.PI * 2);
      
      data[i] = click * envelope * 0.15;
    }

    return buffer;
  }

  public async playSound(soundName: string, volume: number = 1) {
    if (!this.isEnabled || !this.audioContext || this.audioContext.state !== 'running') {
      return;
    }

    // Lazy creation of sound buffer
    const soundBuffer = await this.createSoundIfNotExists(soundName);
    if (!soundBuffer) {
      console.warn(`Sound '${soundName}' not found or failed to create`);
      return;
    }

    try {
      const source = this.audioContext.createBufferSource();
      const gainNode = this.audioContext.createGain();
      
      source.buffer = soundBuffer;
      gainNode.gain.value = this.masterVolume * volume;
      
      source.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      source.start();
    } catch (error) {
      console.warn('Error playing sound:', error);
    }
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    console.log(`Audio ${enabled ? 'enabled' : 'disabled'}`);
  }

  public isAudioEnabled(): boolean {
    return this.isEnabled;
  }

  public setMasterVolume(volume: number) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
  }

  // Convenient methods for common sounds
  public playPageFlip() {
    this.playSound('pageFlip', 0.8);
  }

  public playButtonHover() {
    this.playSound('buttonHover', 0.5);
  }

  public playButtonClick() {
    this.playSound('buttonClick', 0.7);
  }
}

// Singleton instance
export const audioManager = new AudioManager();