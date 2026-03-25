import { supabase } from '../../lib/supabase';
import { fallbackJobs, fallbackCareerBenefits, fallbackCareerPerks } from '../../lib/fallbackData';

export interface Job {
  id: string;
  title_ar: string;
  title_en: string;
  type_ar: string;
  type_en: string;
  location_ar: string;
  location_en: string;
  description_ar: string;
  description_en: string;
  requirements_ar: string[];
  requirements_en: string[];
  status: 'active' | 'inactive' | 'closed';
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface CareerBenefit {
  id: string;
  icon: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  display_order: number;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface CareerPerk {
  id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  display_order: number;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id?: string;
  job_id: string;
  full_name: string;
  email: string;
  phone: string;
  location?: string;
  linkedin?: string;
  portfolio?: string;
  experience_years?: number;
  cover_letter?: string;
  resume_url?: string;
  status?: 'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'hired';
  created_at?: string;
  updated_at?: string;
}

// Check if careers tables exist in Supabase
export async function checkCareersTablesExist(): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('jobs')
      .select('id')
      .limit(1);

    // If there's a table not found error, return false
    if (error && (error.code === 'PGRST205' || error.code === 'PGRST204')) {
      return false;
    }

    return true;
  } catch (error) {
    return false;
  }
}

// Jobs API
export async function getJobs(activeOnly = true): Promise<Job[]> {
  try {
    let query = supabase
      .from('jobs')
      .select('*')
      .order('display_order', { ascending: true });

    if (activeOnly) {
      query = query.eq('status', 'active');
    }

    const { data, error } = await query;

    if (error) {
      // Silently use fallback data if table doesn't exist
      throw error;
    }
    return data || [];
  } catch (error) {
    // Silently return fallback data without console errors
    return activeOnly ? fallbackJobs.filter(j => j.status === 'active') : fallbackJobs;
  }
}

export async function getJobById(id: string): Promise<Job | null> {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching job:', error);
    return null;
  }
}

export async function createJob(job: Omit<Job, 'id' | 'created_at' | 'updated_at'>): Promise<Job | null> {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .insert([job])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating job:', error);
    return null;
  }
}

export async function updateJob(id: string, job: Partial<Job>): Promise<Job | null> {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .update(job)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating job:', error);
    return null;
  }
}

export async function deleteJob(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('jobs')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting job:', error);
    return false;
  }
}

// Career Benefits API
export async function getCareerBenefits(activeOnly = true): Promise<CareerBenefit[]> {
  try {
    let query = supabase
      .from('career_benefits')
      .select('*')
      .order('display_order', { ascending: true });

    if (activeOnly) {
      query = query.eq('status', 'active');
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    // Silently return fallback data without console errors
    return activeOnly ? fallbackCareerBenefits.filter(b => b.status === 'active') : fallbackCareerBenefits;
  }
}

export async function createCareerBenefit(benefit: Omit<CareerBenefit, 'id' | 'created_at' | 'updated_at'>): Promise<CareerBenefit | null> {
  try {
    const { data, error } = await supabase
      .from('career_benefits')
      .insert([benefit])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating career benefit:', error);
    return null;
  }
}

export async function updateCareerBenefit(id: string, benefit: Partial<CareerBenefit>): Promise<CareerBenefit | null> {
  try {
    const { data, error } = await supabase
      .from('career_benefits')
      .update(benefit)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating career benefit:', error);
    return null;
  }
}

export async function deleteCareerBenefit(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('career_benefits')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting career benefit:', error);
    return false;
  }
}

// Career Perks API
export async function getCareerPerks(activeOnly = true): Promise<CareerPerk[]> {
  try {
    let query = supabase
      .from('career_perks')
      .select('*')
      .order('display_order', { ascending: true });

    if (activeOnly) {
      query = query.eq('status', 'active');
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    // Silently return fallback data without console errors
    return activeOnly ? fallbackCareerPerks.filter(p => p.status === 'active') : fallbackCareerPerks;
  }
}

export async function createCareerPerk(perk: Omit<CareerPerk, 'id' | 'created_at' | 'updated_at'>): Promise<CareerPerk | null> {
  try {
    const { data, error } = await supabase
      .from('career_perks')
      .insert([perk])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating career perk:', error);
    return null;
  }
}

export async function updateCareerPerk(id: string, perk: Partial<CareerPerk>): Promise<CareerPerk | null> {
  try {
    const { data, error } = await supabase
      .from('career_perks')
      .update(perk)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating career perk:', error);
    return null;
  }
}

export async function deleteCareerPerk(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('career_perks')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting career perk:', error);
    return false;
  }
}

// Job Applications API
export async function getJobApplications(): Promise<JobApplication[]> {
  try {
    const { data, error } = await supabase
      .from('job_applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    // Return empty array on error (applications are user-submitted, no fallback)
    return [];
  }
}

export async function createJobApplication(application: Omit<JobApplication, 'id' | 'created_at' | 'updated_at'>): Promise<JobApplication | null> {
  try {
    const { data, error } = await supabase
      .from('job_applications')
      .insert([application])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating job application:', error);
    return null;
  }
}

export async function updateJobApplicationStatus(id: string, status: JobApplication['status']): Promise<JobApplication | null> {
  try {
    const { data, error } = await supabase
      .from('job_applications')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating job application status:', error);
    return null;
  }
}

// Upload CV/Resume to Supabase Storage
export async function uploadResume(file: File, jobId: string): Promise<string | null> {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `resumes/${jobId}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('job-applications')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) throw uploadError;

    // Get public URL
    const { data } = supabase.storage
      .from('job-applications')
      .getPublicUrl(filePath);

    return data.publicUrl;
  } catch (error) {
    console.error('Error uploading resume:', error);
    return null;
  }
}