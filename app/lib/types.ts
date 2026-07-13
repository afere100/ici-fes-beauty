export interface IntakeData {
  company_name: string
  contact_name: string
  contact_email: string
  contact_phone: string

  has_website: boolean | null
  website_url: string
  website_host_provider: string
  website_admin_email: string

  has_meta_business_manager: boolean | null
  meta_team_email: string

  has_developer: boolean | null
  developer_name: string
  developer_contact: string

  has_client_database: boolean | null
  client_database_type: string
  client_database_drive_link: string

  has_media_library: boolean | null
  media_library_drive_link: string

  additional_notes: string

  ideal_client_description: string
  service_description_benefit: string
  service_price: string
  service_delivery_method: string
  competitive_advantages: string[]
  competitive_disadvantage: string
  daily_ad_budget: string
}

export const initialIntakeData: IntakeData = {
  company_name: '',
  contact_name: '',
  contact_email: '',
  contact_phone: '+212 ',
  has_website: null,
  website_url: '',
  website_host_provider: '',
  website_admin_email: '',
  has_meta_business_manager: null,
  meta_team_email: '',
  has_developer: null,
  developer_name: '',
  developer_contact: '',
  has_client_database: null,
  client_database_type: '',
  client_database_drive_link: '',
  has_media_library: null,
  media_library_drive_link: '',
  additional_notes: '',
  ideal_client_description: '',
  service_description_benefit: '',
  service_price: '',
  service_delivery_method: '',
  competitive_advantages: ['', '', '', '', ''],
  competitive_disadvantage: '',
  daily_ad_budget: '',
}
