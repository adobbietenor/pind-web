export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      account_merges: {
        Row: {
          id: string
          merged_at: string
          method: string | null
          person_id: string | null
          platform: string | null
          via: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          merged_at?: string
          method?: string | null
          person_id?: string | null
          platform?: string | null
          via?: string | null
        }
        Update: {
          id?: string
          merged_at?: string
          method?: string | null
          person_id?: string | null
          platform?: string | null
          via?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "account_merges_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      age_attestations: {
        Row: {
          attested_at: string
          person_id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          attested_at?: string
          person_id: string
          source: string
        }
        Update: {
          attested_at?: string
          person_id?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "age_attestations_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      app_switches: {
        Row: {
          ios: boolean
          name: string
          updated_at: string
          web: boolean
        }
        ComputedFields: never
        Insert: {
          ios?: boolean
          name: string
          updated_at?: string
          web?: boolean
        }
        Update: {
          ios?: boolean
          name?: string
          updated_at?: string
          web?: boolean
        }
        Relationships: []
      }
      arrivals: {
        Row: {
          arrived_at: string
          gathering_id: string
          note: string
          person_id: string
        }
        ComputedFields: never
        Insert: {
          arrived_at?: string
          gathering_id: string
          note: string
          person_id: string
        }
        Update: {
          arrived_at?: string
          gathering_id?: string
          note?: string
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "arrivals_gathering_id_person_id_fkey"
            columns: ["gathering_id", "person_id"]
            isOneToOne: true
            referencedRelation: "pins"
            referencedColumns: ["gathering_id", "person_id"]
          },
        ]
      }
      blocks: {
        Row: {
          blocked_id: string
          blocker_id: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_id: string
          blocker_id: string
          created_at?: string
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blocks_blocked_id_fkey"
            columns: ["blocked_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blocks_blocker_id_fkey"
            columns: ["blocker_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      cities: {
        Row: {
          adaptive: boolean
          adjust_min_gatherings: number
          adjust_min_lead_days: number
          adjust_window_days: number
          centre_lat: number | null
          centre_lng: number | null
          city_feed_publishing: boolean
          city_score_floor: number
          community_max_per_organiser_weekly: number
          community_max_per_venue_weekly: number
          community_weeks: number
          core_radius_km: number | null
          country: string
          country_code: string
          distance_penalty_max: number | null
          distance_penalty_per_km: number | null
          grow_median_pins: number
          grow_reach: number
          import_weeks: number | null
          max_category_share: number
          max_per_venue_per_week: number
          meet_offset_minutes: number
          meet_offset_morning_minutes: number
          min_capacity: number
          min_per_category: number
          name: string
          publish_lead_days_max: number
          publish_lead_days_min: number
          publish_max: number
          publish_min: number
          publish_target_weekly: number
          room_size: number
          score_floor: number
          search_radius_km: number | null
          shrink_reach: number
          slug: string
          step_down: number
          step_up: number
          timezone: string
        }
        ComputedFields: never
        Insert: {
          adaptive?: boolean
          adjust_min_gatherings?: number
          adjust_min_lead_days?: number
          adjust_window_days?: number
          centre_lat?: number | null
          centre_lng?: number | null
          city_feed_publishing?: boolean
          city_score_floor?: number
          community_max_per_organiser_weekly?: number
          community_max_per_venue_weekly?: number
          community_weeks?: number
          core_radius_km?: number | null
          country?: string
          country_code?: string
          distance_penalty_max?: number | null
          distance_penalty_per_km?: number | null
          grow_median_pins?: number
          grow_reach?: number
          import_weeks?: number | null
          max_category_share?: number
          max_per_venue_per_week?: number
          meet_offset_minutes?: number
          meet_offset_morning_minutes?: number
          min_capacity?: number
          min_per_category?: number
          name: string
          publish_lead_days_max?: number
          publish_lead_days_min?: number
          publish_max?: number
          publish_min?: number
          publish_target_weekly?: number
          room_size?: number
          score_floor?: number
          search_radius_km?: number | null
          shrink_reach?: number
          slug: string
          step_down?: number
          step_up?: number
          timezone: string
        }
        Update: {
          adaptive?: boolean
          adjust_min_gatherings?: number
          adjust_min_lead_days?: number
          adjust_window_days?: number
          centre_lat?: number | null
          centre_lng?: number | null
          city_feed_publishing?: boolean
          city_score_floor?: number
          community_max_per_organiser_weekly?: number
          community_max_per_venue_weekly?: number
          community_weeks?: number
          core_radius_km?: number | null
          country?: string
          country_code?: string
          distance_penalty_max?: number | null
          distance_penalty_per_km?: number | null
          grow_median_pins?: number
          grow_reach?: number
          import_weeks?: number | null
          max_category_share?: number
          max_per_venue_per_week?: number
          meet_offset_minutes?: number
          meet_offset_morning_minutes?: number
          min_capacity?: number
          min_per_category?: number
          name?: string
          publish_lead_days_max?: number
          publish_lead_days_min?: number
          publish_max?: number
          publish_min?: number
          publish_target_weekly?: number
          room_size?: number
          score_floor?: number
          search_radius_km?: number | null
          shrink_reach?: number
          slug?: string
          step_down?: number
          step_up?: number
          timezone?: string
        }
        Relationships: []
      }
      community_check_runs: {
        Row: {
          actor: string
          ai_cost_usd: number
          city: string
          counts: NonNullable<Json>
          error: string | null
          finished_at: string | null
          id: number
          started_at: string
          status: string
          trigger: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          ai_cost_usd?: number
          city: string
          counts?: NonNullable<Json>
          error?: string | null
          finished_at?: string | null
          id?: never
          started_at?: string
          status?: string
          trigger: string
        }
        Update: {
          actor?: string
          ai_cost_usd?: number
          city?: string
          counts?: NonNullable<Json>
          error?: string | null
          finished_at?: string | null
          id?: never
          started_at?: string
          status?: string
          trigger?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_check_runs_city_fkey"
            columns: ["city"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["slug"]
          },
        ]
      }
      community_series: {
        Row: {
          cadence_seen: string | null
          confirmed_through: string | null
          created_at: string
          id: string
          label: string
          last_checked_at: string | null
          last_confirmed_at: string | null
          last_note: string | null
          last_status: string | null
          organiser: string | null
          settled_at: string | null
          settled_by: string | null
          settled_note: string | null
          strikes: number
          unreadable_strikes: number
          url: string
        }
        ComputedFields: never
        Insert: {
          cadence_seen?: string | null
          confirmed_through?: string | null
          created_at?: string
          id?: string
          label: string
          last_checked_at?: string | null
          last_confirmed_at?: string | null
          last_note?: string | null
          last_status?: string | null
          organiser?: string | null
          settled_at?: string | null
          settled_by?: string | null
          settled_note?: string | null
          strikes?: number
          unreadable_strikes?: number
          url: string
        }
        Update: {
          cadence_seen?: string | null
          confirmed_through?: string | null
          created_at?: string
          id?: string
          label?: string
          last_checked_at?: string | null
          last_confirmed_at?: string | null
          last_note?: string | null
          last_status?: string | null
          organiser?: string | null
          settled_at?: string | null
          settled_by?: string | null
          settled_note?: string | null
          strikes?: number
          unreadable_strikes?: number
          url?: string
        }
        Relationships: []
      }
      confirmations: {
        Row: {
          created_at: string
          crew_id: string
          from_person: string
          kind: Database["public"]["Enums"]["confirmation_kind"]
          to_person: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          crew_id: string
          from_person: string
          kind: Database["public"]["Enums"]["confirmation_kind"]
          to_person: string
        }
        Update: {
          created_at?: string
          crew_id?: string
          from_person?: string
          kind?: Database["public"]["Enums"]["confirmation_kind"]
          to_person?: string
        }
        Relationships: [
          {
            foreignKeyName: "confirmations_crew_id_fkey"
            columns: ["crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "confirmations_from_person_fkey"
            columns: ["from_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "confirmations_to_person_fkey"
            columns: ["to_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      connection_invites: {
        Row: {
          created_at: string
          from_person: string
          gathering_id: string
          id: string
          to_person: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_person: string
          gathering_id: string
          id?: string
          to_person: string
        }
        Update: {
          created_at?: string
          from_person?: string
          gathering_id?: string
          id?: string
          to_person?: string
        }
        Relationships: [
          {
            foreignKeyName: "connection_invites_from_person_fkey"
            columns: ["from_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "connection_invites_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "connection_invites_to_person_fkey"
            columns: ["to_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      connection_messages: {
        Row: {
          author_id: string
          body: string
          connection_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          connection_id: string
          created_at?: string
          id?: string
        }
        Update: {
          author_id?: string
          body?: string
          connection_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "connection_messages_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "connection_messages_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "connections"
            referencedColumns: ["id"]
          },
        ]
      }
      connections: {
        Row: {
          a_seen_at: string | null
          b_seen_at: string | null
          created_at: string
          id: string
          person_a: string
          person_b: string
          source_crew_id: string | null
          source_gathering_id: string | null
        }
        ComputedFields: never
        Insert: {
          a_seen_at?: string | null
          b_seen_at?: string | null
          created_at?: string
          id?: string
          person_a: string
          person_b: string
          source_crew_id?: string | null
          source_gathering_id?: string | null
        }
        Update: {
          a_seen_at?: string | null
          b_seen_at?: string | null
          created_at?: string
          id?: string
          person_a?: string
          person_b?: string
          source_crew_id?: string | null
          source_gathering_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "connections_person_a_fkey"
            columns: ["person_a"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "connections_person_b_fkey"
            columns: ["person_b"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "connections_source_crew_id_fkey"
            columns: ["source_crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "connections_source_gathering_id_fkey"
            columns: ["source_gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_points: {
        Row: {
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["contact_kind"]
          opted_out_at: string | null
          person_id: string | null
          pin_friend_id: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["contact_kind"]
          opted_out_at?: string | null
          person_id?: string | null
          pin_friend_id?: string | null
          value: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["contact_kind"]
          opted_out_at?: string | null
          person_id?: string | null
          pin_friend_id?: string | null
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_points_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_points_pin_friend_id_fkey"
            columns: ["pin_friend_id"]
            isOneToOne: false
            referencedRelation: "pin_friends"
            referencedColumns: ["id"]
          },
        ]
      }
      crew_invites: {
        Row: {
          created_at: string
          crew_id: string
          decided_at: string | null
          from_person: string
          gathering_id: string
          id: string
          status: Database["public"]["Enums"]["invite_status"]
          to_person: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          crew_id: string
          decided_at?: string | null
          from_person: string
          gathering_id: string
          id?: string
          status?: Database["public"]["Enums"]["invite_status"]
          to_person: string
        }
        Update: {
          created_at?: string
          crew_id?: string
          decided_at?: string | null
          from_person?: string
          gathering_id?: string
          id?: string
          status?: Database["public"]["Enums"]["invite_status"]
          to_person?: string
        }
        Relationships: [
          {
            foreignKeyName: "crew_invites_crew_id_fkey"
            columns: ["crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_invites_from_person_fkey"
            columns: ["from_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_invites_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_invites_to_person_fkey"
            columns: ["to_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      crew_members: {
        Row: {
          arrival_note: string | null
          arrived_at: string | null
          crew_id: string
          gathering_id: string
          id: string
          joined_at: string
          kind: Database["public"]["Enums"]["crew_kind"]
          last_seen_at: string | null
          left_at: string | null
          person_id: string
          seats: number
        }
        ComputedFields: never
        Insert: {
          arrival_note?: string | null
          arrived_at?: string | null
          crew_id: string
          gathering_id: string
          id?: string
          joined_at?: string
          kind?: Database["public"]["Enums"]["crew_kind"]
          last_seen_at?: string | null
          left_at?: string | null
          person_id: string
          seats?: number
        }
        Update: {
          arrival_note?: string | null
          arrived_at?: string | null
          crew_id?: string
          gathering_id?: string
          id?: string
          joined_at?: string
          kind?: Database["public"]["Enums"]["crew_kind"]
          last_seen_at?: string | null
          left_at?: string | null
          person_id?: string
          seats?: number
        }
        Relationships: [
          {
            foreignKeyName: "crew_members_crew_fkey"
            columns: ["crew_id", "gathering_id", "kind"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id", "gathering_id", "kind"]
          },
          {
            foreignKeyName: "crew_members_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      crew_messages: {
        Row: {
          author_id: string | null
          body: string
          created_at: string
          crew_id: string
          hidden_at: string | null
          id: string
          kind: Database["public"]["Enums"]["message_kind"]
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          created_at?: string
          crew_id: string
          hidden_at?: string | null
          id?: string
          kind: Database["public"]["Enums"]["message_kind"]
        }
        Update: {
          author_id?: string | null
          body?: string
          created_at?: string
          crew_id?: string
          hidden_at?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["message_kind"]
        }
        Relationships: [
          {
            foreignKeyName: "crew_messages_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_messages_crew_id_fkey"
            columns: ["crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
        ]
      }
      crew_proposal_votes: {
        Row: {
          created_at: string
          person_id: string
          proposal_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          person_id: string
          proposal_id: string
        }
        Update: {
          created_at?: string
          person_id?: string
          proposal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crew_proposal_votes_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_proposal_votes_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "crew_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      crew_proposals: {
        Row: {
          created_at: string
          crew_id: string
          id: string
          meet_at: string
          proposed_by: string | null
          spot_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          crew_id: string
          id?: string
          meet_at: string
          proposed_by?: string | null
          spot_id: string
        }
        Update: {
          created_at?: string
          crew_id?: string
          id?: string
          meet_at?: string
          proposed_by?: string | null
          spot_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crew_proposals_crew_id_fkey"
            columns: ["crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_proposals_proposed_by_fkey"
            columns: ["proposed_by"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_proposals_spot_id_fkey"
            columns: ["spot_id"]
            isOneToOne: false
            referencedRelation: "meeting_spots"
            referencedColumns: ["id"]
          },
        ]
      }
      crews: {
        Row: {
          at_event: boolean
          created_at: string
          created_by: string | null
          details: string | null
          dissolved_at: string | null
          gathering_id: string
          hidden_at: string | null
          id: string
          kind: Database["public"]["Enums"]["crew_kind"]
          legacy: boolean
          meet_at: string | null
          name: string | null
          name_status: Database["public"]["Enums"]["squad_name_status"] | null
          room_id: string | null
          sibling_of: string | null
          spot_id: string | null
          state: Database["public"]["Enums"]["crew_state"]
          time_note: string | null
          updated_at: string
          women_only: boolean
        }
        ComputedFields: never
        Insert: {
          at_event?: boolean
          created_at?: string
          created_by?: string | null
          details?: string | null
          dissolved_at?: string | null
          gathering_id: string
          hidden_at?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["crew_kind"]
          legacy?: boolean
          meet_at?: string | null
          name?: string | null
          name_status?: Database["public"]["Enums"]["squad_name_status"] | null
          room_id?: string | null
          sibling_of?: string | null
          spot_id?: string | null
          state?: Database["public"]["Enums"]["crew_state"]
          time_note?: string | null
          updated_at?: string
          women_only?: boolean
        }
        Update: {
          at_event?: boolean
          created_at?: string
          created_by?: string | null
          details?: string | null
          dissolved_at?: string | null
          gathering_id?: string
          hidden_at?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["crew_kind"]
          legacy?: boolean
          meet_at?: string | null
          name?: string | null
          name_status?: Database["public"]["Enums"]["squad_name_status"] | null
          room_id?: string | null
          sibling_of?: string | null
          spot_id?: string | null
          state?: Database["public"]["Enums"]["crew_state"]
          time_note?: string | null
          updated_at?: string
          women_only?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "crews_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crews_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crews_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crews_sibling_of_fkey"
            columns: ["sibling_of"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crews_spot_id_fkey"
            columns: ["spot_id"]
            isOneToOne: false
            referencedRelation: "meeting_spots"
            referencedColumns: ["id"]
          },
        ]
      }
      device_tokens: {
        Row: {
          created_at: string
          last_seen_at: string
          person_id: string
          platform: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          last_seen_at?: string
          person_id: string
          platform: string
          token: string
        }
        Update: {
          created_at?: string
          last_seen_at?: string
          person_id?: string
          platform?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "device_tokens_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      gathering_flags: {
        Row: {
          created_at: string
          gathering_id: string
          id: string
          kind: Database["public"]["Enums"]["gathering_flag_kind"]
          new_starts_at: string | null
          old_starts_at: string | null
          resolution: string | null
          resolved_at: string | null
          resolved_by: string | null
          source: Database["public"]["Enums"]["gathering_source"]
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gathering_id: string
          id?: string
          kind: Database["public"]["Enums"]["gathering_flag_kind"]
          new_starts_at?: string | null
          old_starts_at?: string | null
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          source: Database["public"]["Enums"]["gathering_source"]
          status?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          gathering_id?: string
          id?: string
          kind?: Database["public"]["Enums"]["gathering_flag_kind"]
          new_starts_at?: string | null
          old_starts_at?: string | null
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          source?: Database["public"]["Enums"]["gathering_source"]
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gathering_flags_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      gathering_group_links: {
        Row: {
          created_at: string
          gathering_id: string
          kind: Database["public"]["Enums"]["group_link_kind"]
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gathering_id: string
          kind: Database["public"]["Enums"]["group_link_kind"]
          url: string
        }
        Update: {
          created_at?: string
          gathering_id?: string
          kind?: Database["public"]["Enums"]["group_link_kind"]
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "gathering_group_links_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      gathering_promotions: {
        Row: {
          channel: string
          gathering_id: string
          id: string
          note: string | null
          promoted_at: string
          promoted_by: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          gathering_id: string
          id?: string
          note?: string | null
          promoted_at?: string
          promoted_by: string
        }
        Update: {
          channel?: string
          gathering_id?: string
          id?: string
          note?: string | null
          promoted_at?: string
          promoted_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "gathering_promotions_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      gathering_slug_history: {
        Row: {
          gathering_id: string
          retired_at: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          gathering_id: string
          retired_at?: string
          slug: string
        }
        Update: {
          gathering_id?: string
          retired_at?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "gathering_slug_history_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      gathering_sources: {
        Row: {
          external_id: string | null
          first_seen_at: string
          gathering_id: string
          id: string
          last_seen_at: string
          missing_since: string | null
          snapshot: Json | null
          source: Database["public"]["Enums"]["gathering_source"]
          urls: string[]
        }
        ComputedFields: never
        Insert: {
          external_id?: string | null
          first_seen_at?: string
          gathering_id: string
          id?: string
          last_seen_at?: string
          missing_since?: string | null
          snapshot?: Json | null
          source: Database["public"]["Enums"]["gathering_source"]
          urls?: string[]
        }
        Update: {
          external_id?: string | null
          first_seen_at?: string
          gathering_id?: string
          id?: string
          last_seen_at?: string
          missing_since?: string | null
          snapshot?: Json | null
          source?: Database["public"]["Enums"]["gathering_source"]
          urls?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "gathering_sources_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      gathering_spots: {
        Row: {
          gathering_id: string
          id: string
          meet_at: string
          spot_id: string
        }
        ComputedFields: never
        Insert: {
          gathering_id: string
          id?: string
          meet_at: string
          spot_id: string
        }
        Update: {
          gathering_id?: string
          id?: string
          meet_at?: string
          spot_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gathering_spots_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gathering_spots_spot_id_fkey"
            columns: ["spot_id"]
            isOneToOne: false
            referencedRelation: "meeting_spots"
            referencedColumns: ["id"]
          },
        ]
      }
      gathering_triage: {
        Row: {
          gathering_id: string
          model: string | null
          reason: string | null
          score: number | null
          scored_at: string
        }
        ComputedFields: never
        Insert: {
          gathering_id: string
          model?: string | null
          reason?: string | null
          score?: number | null
          scored_at?: string
        }
        Update: {
          gathering_id?: string
          model?: string | null
          reason?: string | null
          score?: number | null
          scored_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gathering_triage_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: true
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      gathering_withdrawals: {
        Row: {
          gathering_id: string
          note: string | null
          reason: Database["public"]["Enums"]["withdraw_reason"]
          withdrawn_at: string
          withdrawn_by: string
        }
        ComputedFields: never
        Insert: {
          gathering_id: string
          note?: string | null
          reason: Database["public"]["Enums"]["withdraw_reason"]
          withdrawn_at?: string
          withdrawn_by: string
        }
        Update: {
          gathering_id?: string
          note?: string | null
          reason?: Database["public"]["Enums"]["withdraw_reason"]
          withdrawn_at?: string
          withdrawn_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "gathering_withdrawals_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: true
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      gatherings: {
        Row: {
          blurb: string | null
          blurb_at: string | null
          blurb_source: string | null
          blurb_why: string | null
          capacity: number | null
          category: Database["public"]["Enums"]["gathering_category"] | null
          convening: Database["public"]["Enums"]["convening"] | null
          counted_at: string | null
          created_at: string
          dismissed_at: string | null
          door_price_cents: number | null
          ends_at: string | null
          entry: Database["public"]["Enums"]["entry_kind"]
          entry_note: string | null
          event_url: string | null
          featured: boolean
          id: string
          is_seed: boolean
          merged_into_id: string | null
          name: string
          organiser: string | null
          publish_mark: Database["public"]["Enums"]["publish_mark"] | null
          published_at: string | null
          room_size: number | null
          series_id: string | null
          signup_required: boolean
          signup_url: string | null
          slug: string | null
          source: Database["public"]["Enums"]["gathering_source"]
          starts_at: string
          status: string | null
          tab: Database["public"]["Enums"]["list_tab"]
          threshold_notified_at: string | null
          venue_id: string | null
          venue_name_raw: string | null
          withdrawn_at: string | null
          effective_end: string | null
        }
        ComputedFields: "effective_end"
        Insert: {
          blurb?: string | null
          blurb_at?: string | null
          blurb_source?: string | null
          blurb_why?: string | null
          capacity?: number | null
          category?: Database["public"]["Enums"]["gathering_category"] | null
          convening?: Database["public"]["Enums"]["convening"] | null
          counted_at?: string | null
          created_at?: string
          dismissed_at?: string | null
          door_price_cents?: number | null
          ends_at?: string | null
          entry?: Database["public"]["Enums"]["entry_kind"]
          entry_note?: string | null
          event_url?: string | null
          featured?: boolean
          id?: string
          is_seed?: boolean
          merged_into_id?: string | null
          name: string
          organiser?: string | null
          publish_mark?: Database["public"]["Enums"]["publish_mark"] | null
          published_at?: string | null
          room_size?: number | null
          series_id?: string | null
          signup_required?: boolean
          signup_url?: string | null
          slug?: string | null
          source?: Database["public"]["Enums"]["gathering_source"]
          starts_at: string
          status?: never
          tab: Database["public"]["Enums"]["list_tab"]
          threshold_notified_at?: string | null
          venue_id?: string | null
          venue_name_raw?: string | null
          withdrawn_at?: string | null
        }
        Update: {
          blurb?: string | null
          blurb_at?: string | null
          blurb_source?: string | null
          blurb_why?: string | null
          capacity?: number | null
          category?: Database["public"]["Enums"]["gathering_category"] | null
          convening?: Database["public"]["Enums"]["convening"] | null
          counted_at?: string | null
          created_at?: string
          dismissed_at?: string | null
          door_price_cents?: number | null
          ends_at?: string | null
          entry?: Database["public"]["Enums"]["entry_kind"]
          entry_note?: string | null
          event_url?: string | null
          featured?: boolean
          id?: string
          is_seed?: boolean
          merged_into_id?: string | null
          name?: string
          organiser?: string | null
          publish_mark?: Database["public"]["Enums"]["publish_mark"] | null
          published_at?: string | null
          room_size?: number | null
          series_id?: string | null
          signup_required?: boolean
          signup_url?: string | null
          slug?: string | null
          source?: Database["public"]["Enums"]["gathering_source"]
          starts_at?: string
          status?: never
          tab?: Database["public"]["Enums"]["list_tab"]
          threshold_notified_at?: string | null
          venue_id?: string | null
          venue_name_raw?: string | null
          withdrawn_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gatherings_merged_into_id_fkey"
            columns: ["merged_into_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gatherings_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "community_series"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gatherings_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      import_runs: {
        Row: {
          actor: string
          ai_cost_usd: number
          city: string
          counts: NonNullable<Json>
          error: string | null
          finished_at: string | null
          id: number
          source: Database["public"]["Enums"]["gathering_source"]
          started_at: string
          status: string
          tm_calls: number
          trigger: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          ai_cost_usd?: number
          city: string
          counts?: NonNullable<Json>
          error?: string | null
          finished_at?: string | null
          id?: never
          source: Database["public"]["Enums"]["gathering_source"]
          started_at?: string
          status?: string
          tm_calls?: number
          trigger: string
        }
        Update: {
          actor?: string
          ai_cost_usd?: number
          city?: string
          counts?: NonNullable<Json>
          error?: string | null
          finished_at?: string | null
          id?: never
          source?: Database["public"]["Enums"]["gathering_source"]
          started_at?: string
          status?: string
          tm_calls?: number
          trigger?: string
        }
        Relationships: [
          {
            foreignKeyName: "import_runs_city_fkey"
            columns: ["city"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["slug"]
          },
        ]
      }
      keep_requests: {
        Row: {
          created_at: string
          decided_at: string | null
          from_person: string
          gathering_id: string
          id: string
          status: Database["public"]["Enums"]["keep_status"]
          to_person: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          from_person: string
          gathering_id: string
          id?: string
          status?: Database["public"]["Enums"]["keep_status"]
          to_person: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          from_person?: string
          gathering_id?: string
          id?: string
          status?: Database["public"]["Enums"]["keep_status"]
          to_person?: string
        }
        Relationships: [
          {
            foreignKeyName: "keep_requests_from_person_fkey"
            columns: ["from_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "keep_requests_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "keep_requests_to_person_fkey"
            columns: ["to_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      magic_links: {
        Row: {
          created_at: string
          expires_at: string
          gathering_id: string | null
          id: string
          person_id: string
          token_hash: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          gathering_id?: string | null
          id?: string
          person_id: string
          token_hash: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          expires_at?: string
          gathering_id?: string | null
          id?: string
          person_id?: string
          token_hash?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "magic_links_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "magic_links_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_spots: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          sort_order: number
          venue_id: string
          walk_minutes: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          sort_order?: number
          venue_id: string
          walk_minutes?: number | null
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          sort_order?: number
          venue_id?: string
          walk_minutes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "meeting_spots_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      moderation_log: {
        Row: {
          action: string
          actor: string
          at: string
          gathering_id: string | null
          id: number
          note: string | null
          person_id: string | null
          pin_id: string | null
          venue_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          at?: string
          gathering_id?: string | null
          id?: never
          note?: string | null
          person_id?: string | null
          pin_id?: string | null
          venue_id?: string | null
        }
        Update: {
          action?: string
          actor?: string
          at?: string
          gathering_id?: string | null
          id?: never
          note?: string | null
          person_id?: string | null
          pin_id?: string | null
          venue_id?: string | null
        }
        Relationships: []
      }
      neighbourhoods: {
        Row: {
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          name: string
          slug: string
          sort_order: number
        }
        Update: {
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      notification_settings: {
        Row: {
          chat_message: boolean
          day_of: boolean
          digest: boolean
          invite: boolean
          keep_request: boolean
          next_morning: boolean
          person_id: string
          plan_status: boolean
          room_activity: boolean
          room_open: boolean
          solo_proposal: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chat_message?: boolean
          day_of?: boolean
          digest?: boolean
          invite?: boolean
          keep_request?: boolean
          next_morning?: boolean
          person_id: string
          plan_status?: boolean
          room_activity?: boolean
          room_open?: boolean
          solo_proposal?: boolean
          updated_at?: string
        }
        Update: {
          chat_message?: boolean
          day_of?: boolean
          digest?: boolean
          invite?: boolean
          keep_request?: boolean
          next_morning?: boolean
          person_id?: string
          plan_status?: boolean
          room_activity?: boolean
          room_open?: boolean
          solo_proposal?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_settings_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          attempts: number
          body: string
          channel: string | null
          connection_id: string | null
          created_at: string
          crew_id: string | null
          gathering_id: string | null
          id: string
          keep_request_id: string | null
          kind: Database["public"]["Enums"]["notification_kind"]
          last_error: string | null
          path: string
          person_id: string
          room_id: string | null
          sent_at: string | null
          solo_proposal_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          body: string
          channel?: string | null
          connection_id?: string | null
          created_at?: string
          crew_id?: string | null
          gathering_id?: string | null
          id?: string
          keep_request_id?: string | null
          kind: Database["public"]["Enums"]["notification_kind"]
          last_error?: string | null
          path: string
          person_id: string
          room_id?: string | null
          sent_at?: string | null
          solo_proposal_id?: string | null
          title: string
        }
        Update: {
          attempts?: number
          body?: string
          channel?: string | null
          connection_id?: string | null
          created_at?: string
          crew_id?: string | null
          gathering_id?: string | null
          id?: string
          keep_request_id?: string | null
          kind?: Database["public"]["Enums"]["notification_kind"]
          last_error?: string | null
          path?: string
          person_id?: string
          room_id?: string | null
          sent_at?: string | null
          solo_proposal_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_crew_id_fkey"
            columns: ["crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_keep_request_id_fkey"
            columns: ["keep_request_id"]
            isOneToOne: false
            referencedRelation: "keep_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_solo_proposal_id_fkey"
            columns: ["solo_proposal_id"]
            isOneToOne: false
            referencedRelation: "solo_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      ops_alerts: {
        Row: {
          at: string
          error: string | null
          id: number
          kind: string
          local_day: string
          sent: boolean
          subject: string
        }
        ComputedFields: never
        Insert: {
          at?: string
          error?: string | null
          id?: never
          kind: string
          local_day?: never
          sent: boolean
          subject: string
        }
        Update: {
          at?: string
          error?: string | null
          id?: never
          kind?: string
          local_day?: never
          sent?: boolean
          subject?: string
        }
        Relationships: []
      }
      ops_import_schedule: {
        Row: {
          cron: string
          grace_minutes: number
          id: boolean
          reported_at: string | null
          reported_cron: string | null
          reported_scheduled_time: string | null
          utc_hour: number
          utc_minute: number
        }
        ComputedFields: never
        Insert: {
          cron?: string
          grace_minutes?: number
          id?: boolean
          reported_at?: string | null
          reported_cron?: string | null
          reported_scheduled_time?: string | null
          utc_hour?: number
          utc_minute?: number
        }
        Update: {
          cron?: string
          grace_minutes?: number
          id?: boolean
          reported_at?: string | null
          reported_cron?: string | null
          reported_scheduled_time?: string | null
          utc_hour?: number
          utc_minute?: number
        }
        Relationships: []
      }
      outbound_messages: {
        Row: {
          channel: Database["public"]["Enums"]["contact_kind"]
          gathering_id: string
          id: string
          kind: Database["public"]["Enums"]["outbound_kind"]
          person_id: string | null
          pin_friend_id: string | null
          provider_id: string | null
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          channel: Database["public"]["Enums"]["contact_kind"]
          gathering_id: string
          id?: string
          kind: Database["public"]["Enums"]["outbound_kind"]
          person_id?: string | null
          pin_friend_id?: string | null
          provider_id?: string | null
          sent_at?: string
        }
        Update: {
          channel?: Database["public"]["Enums"]["contact_kind"]
          gathering_id?: string
          id?: string
          kind?: Database["public"]["Enums"]["outbound_kind"]
          person_id?: string | null
          pin_friend_id?: string | null
          provider_id?: string | null
          sent_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "outbound_messages_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outbound_messages_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outbound_messages_pin_friend_id_fkey"
            columns: ["pin_friend_id"]
            isOneToOne: false
            referencedRelation: "pin_friends"
            referencedColumns: ["id"]
          },
        ]
      }
      people: {
        Row: {
          auth_user_id: string | null
          created_at: string
          first_name: string
          gatherings_count: number
          hidden_at: string | null
          hidden_from_solo: boolean
          id: string
          is_seed: boolean
          last_initial: string | null
          neighbourhood: string | null
          photo_path: string | null
          photo_status: Database["public"]["Enums"]["photo_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          created_at?: string
          first_name: string
          gatherings_count?: number
          hidden_at?: string | null
          hidden_from_solo?: boolean
          id?: string
          is_seed?: boolean
          last_initial?: string | null
          neighbourhood?: string | null
          photo_path?: string | null
          photo_status?: Database["public"]["Enums"]["photo_status"]
          updated_at?: string
        }
        Update: {
          auth_user_id?: string | null
          created_at?: string
          first_name?: string
          gatherings_count?: number
          hidden_at?: string | null
          hidden_from_solo?: boolean
          id?: string
          is_seed?: boolean
          last_initial?: string | null
          neighbourhood?: string | null
          photo_path?: string | null
          photo_status?: Database["public"]["Enums"]["photo_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "people_neighbourhood_fkey"
            columns: ["neighbourhood"]
            isOneToOne: false
            referencedRelation: "neighbourhoods"
            referencedColumns: ["slug"]
          },
        ]
      }
      people_private: {
        Row: {
          age_attested_at: string
          app_nudge_seen_at: string | null
          birth_year: number | null
          created_at: string
          gender: Database["public"]["Enums"]["gender"]
          include_in_women_only: boolean
          one_on_one: boolean
          one_on_one_audience: Database["public"]["Enums"]["solo_visibility"]
          person_id: string
          updated_at: string
          women_only_rooms: boolean
        }
        ComputedFields: never
        Insert: {
          age_attested_at?: string
          app_nudge_seen_at?: string | null
          birth_year?: number | null
          created_at?: string
          gender: Database["public"]["Enums"]["gender"]
          include_in_women_only?: boolean
          one_on_one?: boolean
          one_on_one_audience?: Database["public"]["Enums"]["solo_visibility"]
          person_id: string
          updated_at?: string
          women_only_rooms?: boolean
        }
        Update: {
          age_attested_at?: string
          app_nudge_seen_at?: string | null
          birth_year?: number | null
          created_at?: string
          gender?: Database["public"]["Enums"]["gender"]
          include_in_women_only?: boolean
          one_on_one?: boolean
          one_on_one_audience?: Database["public"]["Enums"]["solo_visibility"]
          person_id?: string
          updated_at?: string
          women_only_rooms?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "people_private_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      person_handles: {
        Row: {
          created_at: string
          instagram: string
          person_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          instagram: string
          person_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          instagram?: string
          person_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_handles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      person_interests: {
        Row: {
          categories: Database["public"]["Enums"]["gathering_category"][]
          person_id: string
        }
        ComputedFields: never
        Insert: {
          categories?: Database["public"]["Enums"]["gathering_category"][]
          person_id: string
        }
        Update: {
          categories?: Database["public"]["Enums"]["gathering_category"][]
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_interests_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      person_tags: {
        Row: {
          on_list: boolean
          person_id: string
          tag: string
        }
        ComputedFields: never
        Insert: {
          on_list?: boolean
          person_id: string
          tag: string
        }
        Update: {
          on_list?: boolean
          person_id?: string
          tag?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_tags_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_tags_tag_fkey"
            columns: ["tag"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["slug"]
          },
        ]
      }
      photo_checks: {
        Row: {
          ai_cost_usd: number
          at: string
          duration_ms: number | null
          error: string | null
          id: number
          model: string | null
          outcome: string
          person_id: string | null
          photo_path: string
          reason: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          ai_cost_usd?: number
          at?: string
          duration_ms?: number | null
          error?: string | null
          id?: never
          model?: string | null
          outcome: string
          person_id?: string | null
          photo_path: string
          reason?: string | null
          source: string
        }
        Update: {
          ai_cost_usd?: number
          at?: string
          duration_ms?: number | null
          error?: string | null
          id?: never
          model?: string | null
          outcome?: string
          person_id?: string | null
          photo_path?: string
          reason?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "photo_checks_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      pin_friends: {
        Row: {
          age_attested_at: string | null
          claim_token_hash: string
          claimed_at: string | null
          created_at: string
          first_name: string | null
          id: string
          pin_id: string
        }
        ComputedFields: never
        Insert: {
          age_attested_at?: string | null
          claim_token_hash: string
          claimed_at?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          pin_id: string
        }
        Update: {
          age_attested_at?: string | null
          claim_token_hash?: string
          claimed_at?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          pin_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pin_friends_pin_id_fkey"
            columns: ["pin_id"]
            isOneToOne: false
            referencedRelation: "pins"
            referencedColumns: ["id"]
          },
        ]
      }
      pins: {
        Row: {
          created_at: string
          gathering_id: string
          id: string
          open_to_meeting: boolean
          party_total: number
          person_id: string
          solo_opt_in: boolean
          solo_visibility: Database["public"]["Enums"]["solo_visibility"] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gathering_id: string
          id?: string
          open_to_meeting?: boolean
          party_total?: number
          person_id: string
          solo_opt_in?: boolean
          solo_visibility?:
            | Database["public"]["Enums"]["solo_visibility"]
            | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          gathering_id?: string
          id?: string
          open_to_meeting?: boolean
          party_total?: number
          person_id?: string
          solo_opt_in?: boolean
          solo_visibility?:
            | Database["public"]["Enums"]["solo_visibility"]
            | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pins_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pins_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      policy_acceptances: {
        Row: {
          accepted_at: string
          id: string
          person_id: string
          version: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          id?: string
          person_id: string
          version: string
        }
        Update: {
          accepted_at?: string
          id?: string
          person_id?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "policy_acceptances_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      publish_decisions: {
        Row: {
          adjustment: number | null
          ai_score: number | null
          at: string
          candidates: number | null
          category: string | null
          city: string
          distance_km: number | null
          final_score: number | null
          gathering_id: string | null
          gathering_name: string
          id: number
          outcome: Database["public"]["Enums"]["publish_outcome"]
          publish_mark: Database["public"]["Enums"]["publish_mark"] | null
          published_before: number
          rank: number | null
          reason: string
          reason_code: string
          run_id: number | null
          slot: number | null
          slot_kind: string | null
          starts_at: string
          target: number
          venue_id: string | null
          venue_name: string | null
          week_start: string
        }
        ComputedFields: never
        Insert: {
          adjustment?: number | null
          ai_score?: number | null
          at?: string
          candidates?: number | null
          category?: string | null
          city: string
          distance_km?: number | null
          final_score?: number | null
          gathering_id?: string | null
          gathering_name: string
          id?: never
          outcome: Database["public"]["Enums"]["publish_outcome"]
          publish_mark?: Database["public"]["Enums"]["publish_mark"] | null
          published_before: number
          rank?: number | null
          reason: string
          reason_code: string
          run_id?: number | null
          slot?: number | null
          slot_kind?: string | null
          starts_at: string
          target: number
          venue_id?: string | null
          venue_name?: string | null
          week_start: string
        }
        Update: {
          adjustment?: number | null
          ai_score?: number | null
          at?: string
          candidates?: number | null
          category?: string | null
          city?: string
          distance_km?: number | null
          final_score?: number | null
          gathering_id?: string | null
          gathering_name?: string
          id?: never
          outcome?: Database["public"]["Enums"]["publish_outcome"]
          publish_mark?: Database["public"]["Enums"]["publish_mark"] | null
          published_before?: number
          rank?: number | null
          reason?: string
          reason_code?: string
          run_id?: number | null
          slot?: number | null
          slot_kind?: string | null
          starts_at?: string
          target?: number
          venue_id?: string | null
          venue_name?: string | null
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "publish_decisions_city_fkey"
            columns: ["city"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["slug"]
          },
          {
            foreignKeyName: "publish_decisions_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publish_decisions_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "import_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publish_decisions_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      publish_target_log: {
        Row: {
          applied: boolean
          at: string
          city: string
          decision: string
          from_target: number
          id: number
          inputs: NonNullable<Json>
          median_pins: number | null
          min_lead_days: number
          organic_median_pins: number | null
          organic_qualifying: number
          organic_reach_rate: number | null
          qualifying: number
          reach_rate: number | null
          reason: string
          run_id: number | null
          seeded_median_pins: number | null
          seeded_qualifying: number
          seeded_reach_rate: number | null
          to_target: number
          week_start: string
          window_days: number
        }
        ComputedFields: never
        Insert: {
          applied: boolean
          at?: string
          city: string
          decision: string
          from_target: number
          id?: never
          inputs?: NonNullable<Json>
          median_pins?: number | null
          min_lead_days: number
          organic_median_pins?: number | null
          organic_qualifying: number
          organic_reach_rate?: number | null
          qualifying: number
          reach_rate?: number | null
          reason: string
          run_id?: number | null
          seeded_median_pins?: number | null
          seeded_qualifying: number
          seeded_reach_rate?: number | null
          to_target: number
          week_start: string
          window_days: number
        }
        Update: {
          applied?: boolean
          at?: string
          city?: string
          decision?: string
          from_target?: number
          id?: never
          inputs?: NonNullable<Json>
          median_pins?: number | null
          min_lead_days?: number
          organic_median_pins?: number | null
          organic_qualifying?: number
          organic_reach_rate?: number | null
          qualifying?: number
          reach_rate?: number | null
          reason?: string
          run_id?: number | null
          seeded_median_pins?: number | null
          seeded_qualifying?: number
          seeded_reach_rate?: number | null
          to_target?: number
          week_start?: string
          window_days?: number
        }
        Relationships: [
          {
            foreignKeyName: "publish_target_log_city_fkey"
            columns: ["city"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["slug"]
          },
          {
            foreignKeyName: "publish_target_log_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "import_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      reports: {
        Row: {
          context_at: string | null
          context_crew_id: string | null
          context_room_id: string | null
          created_at: string
          decision_note: string | null
          id: string
          is_safety: boolean | null
          reason: Database["public"]["Enums"]["report_reason"]
          reported_content_snapshot: string | null
          reporter_id: string | null
          reviewed_at: string | null
          status: Database["public"]["Enums"]["report_status"]
          target_crew_id: string | null
          target_kind: Database["public"]["Enums"]["report_target"]
          target_message_id: string | null
          target_person_id: string | null
          target_room_message_id: string | null
        }
        ComputedFields: never
        Insert: {
          context_at?: string | null
          context_crew_id?: string | null
          context_room_id?: string | null
          created_at?: string
          decision_note?: string | null
          id?: string
          is_safety?: never
          reason: Database["public"]["Enums"]["report_reason"]
          reported_content_snapshot?: string | null
          reporter_id?: string | null
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["report_status"]
          target_crew_id?: string | null
          target_kind: Database["public"]["Enums"]["report_target"]
          target_message_id?: string | null
          target_person_id?: string | null
          target_room_message_id?: string | null
        }
        Update: {
          context_at?: string | null
          context_crew_id?: string | null
          context_room_id?: string | null
          created_at?: string
          decision_note?: string | null
          id?: string
          is_safety?: never
          reason?: Database["public"]["Enums"]["report_reason"]
          reported_content_snapshot?: string | null
          reporter_id?: string | null
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["report_status"]
          target_crew_id?: string | null
          target_kind?: Database["public"]["Enums"]["report_target"]
          target_message_id?: string | null
          target_person_id?: string | null
          target_room_message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reports_context_crew_id_fkey"
            columns: ["context_crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_context_room_id_fkey"
            columns: ["context_room_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_target_crew_id_fkey"
            columns: ["target_crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_target_message_id_fkey"
            columns: ["target_message_id"]
            isOneToOne: false
            referencedRelation: "crew_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_target_person_id_fkey"
            columns: ["target_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_target_room_message_id_fkey"
            columns: ["target_room_message_id"]
            isOneToOne: false
            referencedRelation: "room_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      room_members: {
        Row: {
          first_posted_at: string | null
          gathering_id: string
          joined_at: string
          last_seen_at: string | null
          left_at: string | null
          person_id: string
          room_id: string
          women_only: boolean
        }
        ComputedFields: never
        Insert: {
          first_posted_at?: string | null
          gathering_id: string
          joined_at?: string
          last_seen_at?: string | null
          left_at?: string | null
          person_id: string
          room_id: string
          women_only: boolean
        }
        Update: {
          first_posted_at?: string | null
          gathering_id?: string
          joined_at?: string
          last_seen_at?: string | null
          left_at?: string | null
          person_id?: string
          room_id?: string
          women_only?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "room_members_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "room_members_room_id_gathering_id_fkey"
            columns: ["room_id", "gathering_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id", "gathering_id"]
          },
        ]
      }
      room_messages: {
        Row: {
          author_id: string
          body: string
          created_at: string
          deleted_at: string | null
          hidden_at: string | null
          id: string
          room_id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          deleted_at?: string | null
          hidden_at?: string | null
          id?: string
          room_id: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          deleted_at?: string | null
          hidden_at?: string | null
          id?: string
          room_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_messages_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "room_messages_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      rooms: {
        Row: {
          created_at: string
          gathering_id: string
          id: string
          number: number
          women_only: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gathering_id: string
          id?: string
          number: number
          women_only?: boolean
        }
        Update: {
          created_at?: string
          gathering_id?: string
          id?: string
          number?: number
          women_only?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "rooms_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
        ]
      }
      solo_proposals: {
        Row: {
          created_at: string
          crew_id: string | null
          decided_at: string | null
          declined_by_recipient: boolean
          from_person: string
          gathering_id: string
          id: string
          line: number | null
          meet_at: string | null
          spot_id: string | null
          status: Database["public"]["Enums"]["solo_proposal_status"]
          to_person: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          crew_id?: string | null
          decided_at?: string | null
          declined_by_recipient?: boolean
          from_person: string
          gathering_id: string
          id?: string
          line?: number | null
          meet_at?: string | null
          spot_id?: string | null
          status?: Database["public"]["Enums"]["solo_proposal_status"]
          to_person: string
        }
        Update: {
          created_at?: string
          crew_id?: string | null
          decided_at?: string | null
          declined_by_recipient?: boolean
          from_person?: string
          gathering_id?: string
          id?: string
          line?: number | null
          meet_at?: string | null
          spot_id?: string | null
          status?: Database["public"]["Enums"]["solo_proposal_status"]
          to_person?: string
        }
        Relationships: [
          {
            foreignKeyName: "solo_proposals_crew_id_fkey"
            columns: ["crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solo_proposals_from_person_fkey"
            columns: ["from_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solo_proposals_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solo_proposals_spot_id_fkey"
            columns: ["spot_id"]
            isOneToOne: false
            referencedRelation: "meeting_spots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solo_proposals_to_person_fkey"
            columns: ["to_person"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      spot_suggestions: {
        Row: {
          address: string | null
          created_at: string
          decided_at: string | null
          description: string | null
          evidence_url: string | null
          id: string
          meeting_spot_id: string | null
          name: string
          reason: string | null
          status: Database["public"]["Enums"]["suggestion_status"]
          venue_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          decided_at?: string | null
          description?: string | null
          evidence_url?: string | null
          id?: string
          meeting_spot_id?: string | null
          name: string
          reason?: string | null
          status?: Database["public"]["Enums"]["suggestion_status"]
          venue_id: string
        }
        Update: {
          address?: string | null
          created_at?: string
          decided_at?: string | null
          description?: string | null
          evidence_url?: string | null
          id?: string
          meeting_spot_id?: string | null
          name?: string
          reason?: string | null
          status?: Database["public"]["Enums"]["suggestion_status"]
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spot_suggestions_meeting_spot_id_fkey"
            columns: ["meeting_spot_id"]
            isOneToOne: false
            referencedRelation: "meeting_spots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spot_suggestions_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      spot_votes: {
        Row: {
          created_at: string
          gathering_id: string
          gathering_spot_id: string
          person_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gathering_id: string
          gathering_spot_id: string
          person_id: string
        }
        Update: {
          created_at?: string
          gathering_id?: string
          gathering_spot_id?: string
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spot_votes_gathering_spot_fkey"
            columns: ["gathering_spot_id", "gathering_id"]
            isOneToOne: false
            referencedRelation: "gathering_spots"
            referencedColumns: ["id", "gathering_id"]
          },
          {
            foreignKeyName: "spot_votes_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      squad_name_checks: {
        Row: {
          ai_cost_usd: number
          at: string
          crew_id: string | null
          duration_ms: number | null
          error: string | null
          id: string
          model: string | null
          name: string
          outcome: string
          reason: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          ai_cost_usd?: number
          at?: string
          crew_id?: string | null
          duration_ms?: number | null
          error?: string | null
          id?: string
          model?: string | null
          name: string
          outcome: string
          reason?: string | null
          source: string
        }
        Update: {
          ai_cost_usd?: number
          at?: string
          crew_id?: string | null
          duration_ms?: number | null
          error?: string | null
          id?: string
          model?: string | null
          name?: string
          outcome?: string
          reason?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "squad_name_checks_crew_id_fkey"
            columns: ["crew_id"]
            isOneToOne: false
            referencedRelation: "crews"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_comment_reads: {
        Row: {
          read_at: string
          read_by: string
          response_id: string
        }
        ComputedFields: never
        Insert: {
          read_at?: string
          read_by: string
          response_id: string
        }
        Update: {
          read_at?: string
          read_by?: string
          response_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_comment_reads_response_id_fkey"
            columns: ["response_id"]
            isOneToOne: true
            referencedRelation: "survey_responses"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_responses: {
        Row: {
          comment: string | null
          created_at: string
          gathering_id: string
          how_was_it: Database["public"]["Enums"]["survey_how_was_it"] | null
          id: string
          met: Database["public"]["Enums"]["survey_met"] | null
          person_id: string | null
          would_have_gone:
            | Database["public"]["Enums"]["survey_would_have_gone"]
            | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          gathering_id: string
          how_was_it?: Database["public"]["Enums"]["survey_how_was_it"] | null
          id?: string
          met?: Database["public"]["Enums"]["survey_met"] | null
          person_id?: string | null
          would_have_gone?:
            | Database["public"]["Enums"]["survey_would_have_gone"]
            | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          gathering_id?: string
          how_was_it?: Database["public"]["Enums"]["survey_how_was_it"] | null
          id?: string
          met?: Database["public"]["Enums"]["survey_met"] | null
          person_id?: string | null
          would_have_gone?:
            | Database["public"]["Enums"]["survey_would_have_gone"]
            | null
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_gathering_id_fkey"
            columns: ["gathering_id"]
            isOneToOne: false
            referencedRelation: "gatherings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "survey_responses_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      tags: {
        Row: {
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          name: string
          slug: string
          sort_order: number
        }
        Update: {
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      venue_aliases: {
        Row: {
          alias: string
          alias_key: string | null
          created_at: string
          id: string
          venue_id: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          alias_key?: never
          created_at?: string
          id?: string
          venue_id: string
        }
        Update: {
          alias?: string
          alias_key?: never
          created_at?: string
          id?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_aliases_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_external_ids: {
        Row: {
          created_at: string
          external_id: string
          needs_review: boolean
          source: Database["public"]["Enums"]["gathering_source"]
          venue_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          external_id: string
          needs_review?: boolean
          source: Database["public"]["Enums"]["gathering_source"]
          venue_id: string
        }
        Update: {
          created_at?: string
          external_id?: string
          needs_review?: boolean
          source?: Database["public"]["Enums"]["gathering_source"]
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_external_ids_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_map_renders: {
        Row: {
          attempts: number
          bytes: number | null
          last_error: string | null
          map_key: string
          status: string
          updated_at: string
          venue_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          bytes?: number | null
          last_error?: string | null
          map_key: string
          status?: string
          updated_at?: string
          venue_id: string
        }
        Update: {
          attempts?: number
          bytes?: number | null
          last_error?: string | null
          map_key?: string
          status?: string
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_map_renders_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venues: {
        Row: {
          address: string | null
          city: string
          created_at: string
          id: string
          is_seed: boolean
          latitude: number | null
          longitude: number | null
          map_image_path: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string
          created_at?: string
          id?: string
          is_seed?: boolean
          latitude?: number | null
          longitude?: number | null
          map_image_path?: string | null
          name: string
        }
        Update: {
          address?: string | null
          city?: string
          created_at?: string
          id?: string
          is_seed?: boolean
          latitude?: number | null
          longitude?: number | null
          map_image_path?: string | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "venues_city_fkey"
            columns: ["city"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["slug"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_add_anonymous_tester: {
        Args: { p_actor: string; p_user: string }
        Returns: undefined
      }
      admin_ai_spend_today: { Args: { p_city: string }; Returns: number }
      admin_alert_already_sent_today: {
        Args: { p_kind: string }
        Returns: boolean
      }
      admin_anonymous_testers: {
        Args: Record<PropertyKey, never>
        Returns: {
          added_at: string
          auth_user_id: string
          email: string
          first_name: string
          still_anonymous: boolean
        }[]
      }
      admin_apply_publish_target: {
        Args: { p_actor: string; p_city: string; p_target: number }
        Returns: number
      }
      admin_approve_spot: {
        Args: {
          p_actor: string
          p_description: string
          p_name: string
          p_suggestion: string
        }
        Returns: string
      }
      admin_approve_squad_name: {
        Args: { p_actor: string; p_crew: string }
        Returns: undefined
      }
      admin_ban_person: {
        Args: { p_actor: string; p_note?: string; p_person: string }
        Returns: string
      }
      admin_categorise_gatherings: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      admin_city_import_apply: {
        Args: { p_plan: Json; p_run: number }
        Returns: Json
      }
      admin_claim_squad_name_check: {
        Args: { p_crew: string; p_name: string }
        Returns: boolean
      }
      admin_clear_anonymous_tester: {
        Args: { p_user: string }
        Returns: undefined
      }
      admin_clear_stale_anonymous_testers: {
        Args: { p_older_than?: string; p_only?: string }
        Returns: number
      }
      admin_comment_read: {
        Args: { p_actor: string; p_response: string }
        Returns: undefined
      }
      admin_comments: {
        Args: { p_limit?: number }
        Returns: {
          comment: string
          created_at: string
          first_name: string
          gathering_id: string
          gathering_name: string
          id: string
          read_at: string
          read_by: string
          starts_at: string
          would_have_gone: Database["public"]["Enums"]["survey_would_have_gone"]
        }[]
      }
      admin_confirm_venue: {
        Args: { p_actor: string; p_venue: string }
        Returns: undefined
      }
      admin_count_ended_gatherings: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      admin_create_series: {
        Args: {
          p_actor: string
          p_cadence: Database["public"]["Enums"]["series_cadence"]
          p_template: Json
          p_until: string
        }
        Returns: Json
      }
      admin_delete_expired_crew_messages: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      admin_delete_expired_room_messages: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      admin_delete_pin: {
        Args: { p_actor: string; p_note?: string; p_pin: string }
        Returns: undefined
      }
      admin_delete_promotion: {
        Args: { p_actor: string; p_promotion: string }
        Returns: undefined
      }
      admin_dismiss_gathering: {
        Args: { p_actor: string; p_gathering: string }
        Returns: undefined
      }
      admin_dismiss_reports: {
        Args: { p_actor: string; p_note?: string; p_person: string }
        Returns: undefined
      }
      admin_end_all_solo_plans: { Args: { p_actor: string }; Returns: number }
      admin_forget_device: { Args: { p_token: string }; Returns: undefined }
      admin_gatherings_without_spots: {
        Args: Record<PropertyKey, never>
        Returns: {
          gathering_id: string
          name: string
          slug: string
          starts_at: string
          venue_id: string
          venue_name: string
        }[]
      }
      admin_groups_tick: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_hide_person: {
        Args: { p_actor: string; p_note?: string; p_person: string }
        Returns: undefined
      }
      admin_import_apply: {
        Args: { p_plan: Json; p_run: number }
        Returns: Json
      }
      admin_import_due: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_import_health: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_keep_hidden: {
        Args: { p_actor: string; p_note?: string; p_person: string }
        Returns: undefined
      }
      admin_mark_notification: {
        Args: { p_channel: string; p_error: string; p_id: string }
        Returns: undefined
      }
      admin_merge_anonymous: {
        Args: { p_anon: string; p_perm: string; p_photo_dest?: string }
        Returns: Json
      }
      admin_merge_gatherings: {
        Args: { p_actor: string; p_loser: string; p_survivor: string }
        Returns: undefined
      }
      admin_merge_photo_plan: {
        Args: { p_anon: string; p_perm: string }
        Returns: string
      }
      admin_merge_recorded: {
        Args: {
          p_anon: string
          p_method: string
          p_perm: string
          p_photo_dest: string
          p_platform: string
          p_via: string
        }
        Returns: Json
      }
      admin_merge_venues: {
        Args: { p_actor: string; p_from: string; p_into: string }
        Returns: undefined
      }
      admin_mint_slug: { Args: { p_gathering: string }; Returns: string }
      admin_next_morning_tick: { Args: { p_now?: string }; Returns: number }
      admin_pending_notifications: {
        Args: { p_limit?: number }
        Returns: {
          attempts: number
          body: string
          email: string
          id: string
          kind: Database["public"]["Enums"]["notification_kind"]
          path: string
          person_id: string
          title: string
          tokens: string[]
        }[]
      }
      admin_photo_states: {
        Args: Record<PropertyKey, never>
        Returns: {
          check_failing: number
          never_checked: number
          waiting_for_human: number
        }[]
      }
      admin_photo_webhook_health: {
        Args: Record<PropertyKey, never>
        Returns: {
          last_at: string
          last_body: string
          last_error: string
          last_status: number
          secret_fingerprint: string
          secret_padded: boolean
          secret_set: boolean
          url: string
          waiting: number
        }[]
      }
      admin_photos_waiting: {
        Args: { p_limit: number }
        Returns: {
          id: string
          photo_path: string
        }[]
      }
      admin_publish_gathering: {
        Args: { p_actor: string; p_gathering: string }
        Returns: undefined
      }
      admin_publish_outcomes: {
        Args: { p_city: string; p_days: number }
        Returns: Json
      }
      admin_purge_ticketmaster_data: {
        Args: { p_days?: number }
        Returns: Json
      }
      admin_record_alert: {
        Args: {
          p_error: string
          p_kind: string
          p_sent: boolean
          p_subject: string
        }
        Returns: undefined
      }
      admin_record_map_render: {
        Args: {
          p_bytes?: number
          p_error?: string
          p_key: string
          p_ok: boolean
          p_venue: string
        }
        Returns: number
      }
      admin_record_photo_check: {
        Args: {
          p_cost?: number
          p_duration_ms?: number
          p_error?: string
          p_model?: string
          p_outcome: string
          p_person: string
          p_photo_path: string
          p_reason?: string
          p_source: string
        }
        Returns: Database["public"]["Enums"]["photo_status"]
      }
      admin_record_promotion: {
        Args: {
          p_actor: string
          p_channel: string
          p_gathering: string
          p_note: string
        }
        Returns: string
      }
      admin_record_series_check: {
        Args: {
          p_cadence?: string
          p_confirmed_through?: string
          p_note?: string
          p_outcome: string
          p_series: string
          p_status?: string
        }
        Returns: undefined
      }
      admin_record_squad_name_check: {
        Args: {
          p_cost?: number
          p_crew: string
          p_duration_ms?: number
          p_error?: string
          p_model?: string
          p_name: string
          p_outcome: string
          p_reason?: string
          p_source: string
        }
        Returns: Database["public"]["Enums"]["squad_name_status"]
      }
      admin_reject_spot: {
        Args: { p_actor: string; p_suggestion: string }
        Returns: undefined
      }
      admin_report_alert: {
        Args: { p_report: string }
        Returns: {
          created_at: string
          crew_name: string
          first_name: string
          hidden: boolean
          person_id: string
          reason: Database["public"]["Enums"]["report_reason"]
          report_id: string
          reports_on_them: number
          target_kind: Database["public"]["Enums"]["report_target"]
        }[]
      }
      admin_report_alert_wanted: {
        Args: { p_reporter: string; p_target: string }
        Returns: boolean
      }
      admin_report_import_schedule: {
        Args: { p_cron: string; p_scheduled_time: string }
        Returns: undefined
      }
      admin_rescore_photo: {
        Args: {
          p_cost?: number
          p_duration_ms?: number
          p_model?: string
          p_only_if_ai?: boolean
          p_outcome: string
          p_person: string
          p_photo_path: string
          p_reason?: string
        }
        Returns: string
      }
      admin_resolve_flag: {
        Args: { p_actor: string; p_flag: string; p_resolution: string }
        Returns: undefined
      }
      admin_restore_gathering: {
        Args: { p_actor: string; p_gathering: string }
        Returns: undefined
      }
      admin_return_to_solo: {
        Args: { p_actor: string; p_note?: string; p_person: string }
        Returns: undefined
      }
      admin_save_publish_settings: {
        Args: { p_actor: string; p_city: string; p_settings: Json }
        Returns: undefined
      }
      admin_set_app_switch: {
        Args: {
          p_actor: string
          p_ios: boolean
          p_name: string
          p_web: boolean
        }
        Returns: undefined
      }
      admin_set_blurb: {
        Args: {
          p_actor: string
          p_blurb: string
          p_gathering: string
          p_source: string
          p_why: string
        }
        Returns: boolean
      }
      admin_set_photo_status: {
        Args: {
          p_actor: string
          p_person: string
          p_photo_path: string
          p_status: Database["public"]["Enums"]["photo_status"]
        }
        Returns: undefined
      }
      admin_set_publish_mark: {
        Args: { p_actor: string; p_gathering: string; p_mark: string }
        Returns: undefined
      }
      admin_set_slug: {
        Args: { p_actor: string; p_gathering: string; p_slug: string }
        Returns: string
      }
      admin_set_solo_brake: {
        Args: { p_actor: string; p_pulled: boolean }
        Returns: number
      }
      admin_set_squad_listed: {
        Args: {
          p_actor: string
          p_crew: string
          p_listed: boolean
          p_note?: string
        }
        Returns: undefined
      }
      admin_set_tester: {
        Args: {
          p_actor: string
          p_auth_user: string
          p_note?: string
          p_on: boolean
        }
        Returns: undefined
      }
      admin_settle_series: {
        Args: { p_actor: string; p_note?: string; p_series: string }
        Returns: undefined
      }
      admin_solo_brake: {
        Args: Record<PropertyKey, never>
        Returns: {
          changed_at: string
          pulled: boolean
          pulled_at: string
        }[]
      }
      admin_solo_metrics: {
        Args: { p_from?: string; p_to?: string }
        Returns: Json
      }
      admin_squad_name_states: {
        Args: Record<PropertyKey, never>
        Returns: {
          check_failing: number
          never_checked: number
          oldest_waiting: string
          rejected_7d: number
        }[]
      }
      admin_squad_names_waiting: {
        Args: { p_limit: number }
        Returns: {
          crew_id: string
          name: string
        }[]
      }
      admin_start_check_run: {
        Args: { p_actor: string; p_city: string; p_trigger: string }
        Returns: number
      }
      admin_start_import_run: {
        Args: {
          p_actor: string
          p_city: string
          p_source: Database["public"]["Enums"]["gathering_source"]
          p_trigger: string
        }
        Returns: number
      }
      admin_switch_off: {
        Args: {
          p_kind: Database["public"]["Enums"]["notification_kind"]
          p_person: string
        }
        Returns: undefined
      }
      admin_tab_gatherings: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      admin_testers: {
        Args: Record<PropertyKey, never>
        Returns: {
          added_at: string
          added_by: string
          auth_user_id: string
          email: string
          note: string
        }[]
      }
      admin_top_up_spot_poll: {
        Args: { p_gathering: string }
        Returns: undefined
      }
      admin_unban_person: {
        Args: { p_actor: string; p_note?: string; p_person: string }
        Returns: string
      }
      admin_unhide_person: {
        Args: { p_actor: string; p_note?: string; p_person: string }
        Returns: undefined
      }
      admin_unpublish_gathering: {
        Args: { p_actor: string; p_gathering: string }
        Returns: undefined
      }
      admin_unread_comments: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      admin_unwithdraw_gathering: {
        Args: { p_actor: string; p_gathering: string }
        Returns: undefined
      }
      admin_venue_map_keys: {
        Args: Record<PropertyKey, never>
        Returns: {
          coord_key: string
          venue_id: string
        }[]
      }
      admin_watchdog_import: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_withdraw_gathering: {
        Args: {
          p_actor: string
          p_gathering: string
          p_note: string
          p_reason: Database["public"]["Enums"]["withdraw_reason"]
        }
        Returns: undefined
      }
      after_state: { Args: { p_gathering: string }; Returns: Json }
      after_tick: {
        Args: {
          p_crew: string
          p_kind: Database["public"]["Enums"]["confirmation_kind"]
          p_on: boolean
          p_to: string
        }
        Returns: undefined
      }
      answer_keep: {
        Args: { p_accept: boolean; p_request: string }
        Returns: undefined
      }
      ask_keep: { Args: { p_gathering: string; p_to: string }; Returns: string }
      chip_category: {
        Args: { p_classification: string }
        Returns: Database["public"]["Enums"]["gathering_category"]
      }
      clear_here: { Args: { p_gathering: string }; Returns: undefined }
      connection_chat: {
        Args: { p_connection: string }
        Returns: {
          connection_id: string
          first_name: string
          my_seen_at: string
          person_id: string
          photo_path: string
          since: string
        }[]
      }
      connection_seen: { Args: { p_connection: string }; Returns: undefined }
      connection_with: { Args: { p_other: string }; Returns: string }
      convening_of: {
        Args: { p_gathering: string }
        Returns: Database["public"]["Enums"]["convening"]
      }
      crew_seen: { Args: { p_crew: string }; Returns: undefined }
      delete_room_message: { Args: { p_message: string }; Returns: undefined }
      edit_squad: {
        Args: {
          p_crew: string
          p_details: string
          p_name: string
          p_spot: string
          p_time_note: string
        }
        Returns: undefined
      }
      effective_end: {
        Args: {
          g: Omit<
            Database["public"]["Tables"]["gatherings"]["Row"],
            Database["public"]["Tables"]["gatherings"]["ComputedFields"]
          >
        }
        Returns: string
      }
      gathering_counts: {
        Args: { gathering_ids: string[] }
        Returns: {
          crews_open: boolean
          gathering_id: string
          men: number
          open_to_meeting: number
          other: number
          pinned: number
          women: number
        }[]
      }
      group_closes_at: { Args: { p_crew: string }; Returns: string }
      here_now: { Args: { p_gathering: string }; Returns: Json }
      i_may_meet: { Args: Record<PropertyKey, never>; Returns: boolean }
      invite_connection: {
        Args: { p_gathering: string; p_to: string }
        Returns: undefined
      }
      invite_more: {
        Args: { p_crew: string; p_invitees: string[] }
        Returns: undefined
      }
      invite_options: {
        Args: { p_to: string }
        Returns: {
          already: string
          gathering_id: string
          name: string
          slug: string
          starts_at: string
        }[]
      }
      join_general_room: { Args: { p_gathering: string }; Returns: undefined }
      join_squad: { Args: { p_crew: string }; Returns: string }
      keep_people: { Args: { p_gathering: string }; Returns: Json }
      leave_group: { Args: { p_crew: string }; Returns: undefined }
      leave_women_only_room: {
        Args: { p_gathering: string }
        Returns: undefined
      }
      my_blocks: {
        Args: Record<PropertyKey, never>
        Returns: {
          blocked_at: string
          first_name: string
          person_id: string
        }[]
      }
      my_chats: { Args: Record<PropertyKey, never>; Returns: Json }
      my_connections: {
        Args: Record<PropertyKey, never>
        Returns: {
          connection_id: string
          first_name: string
          gathering_id: string
          last: Json
          met_at: string
          neighbourhood: string
          one_on_one: boolean
          person_id: string
          photo_path: string
          since: string
          unread: number
        }[]
      }
      my_invites: {
        Args: { p_gathering: string }
        Returns: {
          crew_id: string
          from_name: string
          invite_id: string
          members: string[]
        }[]
      }
      my_keep_requests: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          first_name: string
          gathering_id: string
          gathering_name: string
          met_as: string
          person_id: string
          photo_path: string
          request_id: string
        }[]
      }
      my_one_on_one: { Args: Record<PropertyKey, never>; Returns: Json }
      my_photo_rejected: { Args: Record<PropertyKey, never>; Returns: boolean }
      my_record_times: { Args: Record<PropertyKey, never>; Returns: Json }
      my_rooms: {
        Args: { p_gathering: string }
        Returns: {
          members: number
          number: number
          open: boolean
          room_id: string
          women_only: boolean
        }[]
      }
      my_solo: {
        Args: { p_gathering: string }
        Returns: Database["public"]["Enums"]["solo_visibility"]
      }
      my_solo_export: { Args: Record<PropertyKey, never>; Returns: Json }
      my_solo_proposals: {
        Args: { p_gathering: string }
        Returns: {
          created_at: string
          direction: string
          first_name: string
          line: number
          meet_at: string
          person_id: string
          proposal_id: string
          spot_id: string
          spot_name: string
        }[]
      }
      my_solo_requests: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          first_name: string
          gathering_id: string
          gathering_name: string
          gathering_slug: string
          person_id: string
          photo_path: string
          proposal_id: string
          starts_at: string
        }[]
      }
      propose_solo: {
        Args: {
          p_gathering: string
          p_line: number
          p_meet_at: string
          p_spot: string
          p_to: string
        }
        Returns: string
      }
      public_gathering: { Args: { p_slug: string }; Returns: Json }
      public_gatherings:
        | {
            Args: { p_city: string; p_from: string; p_to: string }
            Returns: {
              blurb: string
              category: Database["public"]["Enums"]["gathering_category"]
              city_name: string
              city_timezone: string
              crews_open: boolean
              door_price_cents: number
              ends_at: string
              entry: Database["public"]["Enums"]["entry_kind"]
              entry_note: string
              name: string
              open_to_meeting: number
              pinned: number
              signup_required: boolean
              slug: string
              source: Database["public"]["Enums"]["gathering_source"]
              starts_at: string
              venue_id: string
              venue_name: string
            }[]
          }
        | {
            Args: {
              p_city: string
              p_from: string
              p_query: string
              p_to: string
            }
            Returns: {
              blurb: string
              category: Database["public"]["Enums"]["gathering_category"]
              city_name: string
              city_timezone: string
              crews_open: boolean
              door_price_cents: number
              ends_at: string
              entry: Database["public"]["Enums"]["entry_kind"]
              entry_note: string
              name: string
              open_to_meeting: number
              pinned: number
              signup_required: boolean
              slug: string
              source: Database["public"]["Enums"]["gathering_source"]
              starts_at: string
              tab: Database["public"]["Enums"]["list_tab"]
              venue_id: string
              venue_name: string
            }[]
          }
      register_device: {
        Args: { p_platform: string; p_token: string }
        Returns: undefined
      }
      remove_connection: { Args: { p_other: string }; Returns: undefined }
      remove_me_under_19: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      rename_squad: {
        Args: { p_crew: string; p_name: string }
        Returns: undefined
      }
      respond_to_invite: {
        Args: { p_accept: boolean; p_invite: string }
        Returns: undefined
      }
      respond_to_solo: {
        Args: { p_accept: boolean; p_proposal: string }
        Returns: string
      }
      room_seen: { Args: { p_room: string }; Returns: undefined }
      set_event_one_on_one: {
        Args: {
          p_audience: Database["public"]["Enums"]["solo_visibility"]
          p_gathering: string
          p_on: boolean
        }
        Returns: undefined
      }
      set_here: {
        Args: { p_gathering: string; p_note: string }
        Returns: undefined
      }
      set_one_on_one: {
        Args: {
          p_audience: Database["public"]["Enums"]["solo_visibility"]
          p_on: boolean
        }
        Returns: undefined
      }
      set_solo_place: {
        Args: {
          p_at_event: boolean
          p_crew: string
          p_spot: string
          p_time_note: string
        }
        Returns: undefined
      }
      set_women_only_rooms: { Args: { p_on: boolean }; Returns: undefined }
      showed_up: { Args: { p_person: string }; Returns: boolean }
      solo_available: { Args: Record<PropertyKey, never>; Returns: boolean }
      solo_people: {
        Args: { p_gathering: string }
        Returns: {
          party_total: number
          person_id: string
        }[]
      }
      spot_poll: {
        Args: { p_gathering: string }
        Returns: {
          gathering_spot_id: string
          votes: number
        }[]
      }
      squads: {
        Args: { p_gathering: string }
        Returns: {
          crew_id: string
          details: string
          is_full: boolean
          meet_at: string
          members: Json
          name: string
          seats: number
          spot: string
          spot_id: string
          time_note: string
          women_only: boolean
        }[]
      }
      start_group: {
        Args: { p_invitees: string[]; p_room: string }
        Returns: string
      }
      start_squad:
        | {
            Args: {
              p_details: string
              p_gathering: string
              p_name: string
              p_spot: string
              p_time_note: string
              p_women_only: boolean
            }
            Returns: string
          }
        | {
            Args: {
              p_gathering: string
              p_meet_at: string
              p_name: string
              p_spot: string
              p_women_only: boolean
            }
            Returns: string
          }
      tab_for_classification: {
        Args: { p_classification: string }
        Returns: Database["public"]["Enums"]["list_tab"]
      }
      take_back_keep: {
        Args: { p_gathering: string; p_to: string }
        Returns: undefined
      }
      unblock_person: { Args: { p_person: string }; Returns: undefined }
      venue_map_key: { Args: { p_lat: number; p_lng: number }; Returns: string }
      waiting_for_women_only_room: {
        Args: { p_gathering: string }
        Returns: boolean
      }
      withdraw_solo: { Args: { p_proposal: string }; Returns: undefined }
      women_only_offer: { Args: { p_gathering: string }; Returns: boolean }
    }
    Enums: {
      confirmation_kind: "we_met" | "keep_in_touch"
      contact_kind: "email" | "sms"
      convening: "at_the_gathering" | "a_spot_first" | "after"
      crew_kind: "crew" | "solo"
      crew_state: "forming" | "spot_set" | "live" | "done" | "dissolved"
      entry_kind: "free" | "door" | "ticketed"
      gathering_category:
        | "live_music"
        | "sport"
        | "comedy"
        | "games"
        | "cycling"
        | "running"
        | "outdoors"
        | "markets"
      gathering_flag_kind:
        | "date_changed"
        | "rescheduled"
        | "postponed"
        | "cancelled"
        | "missing"
      gathering_source: "ticketmaster" | "manual" | "ai" | "city"
      gender: "woman" | "man" | "nonbinary" | "undisclosed"
      group_link_kind: "everyone" | "women_only"
      invite_status: "sent" | "accepted" | "declined" | "expired" | "withdrawn"
      keep_status: "open" | "accepted" | "declined" | "withdrawn"
      list_tab: "events" | "community"
      message_kind: "system" | "user" | "arrival"
      notification_kind:
        | "digest"
        | "room_open"
        | "plan_status"
        | "day_of"
        | "next_morning"
        | "room_activity"
        | "invite"
        | "solo_proposal"
        | "keep_request"
        | "chat_message"
      outbound_kind: "threshold" | "survey"
      photo_status: "pending" | "approved" | "needs_review" | "rejected"
      publish_mark: "publish" | "never"
      publish_outcome: "published" | "skipped"
      report_reason: "uncomfortable" | "not_who_they_said" | "under_19" | "spam"
      report_status: "open" | "auto_hidden" | "actioned" | "dismissed"
      report_target: "person" | "crew" | "message"
      series_cadence: "weekly" | "fortnightly" | "monthly"
      solo_proposal_status:
        | "open"
        | "accepted"
        | "declined"
        | "withdrawn"
        | "expired"
        | "closed"
      solo_visibility: "everyone" | "women_only"
      squad_name_status: "pending" | "approved" | "rejected"
      suggestion_status: "pending" | "approved" | "rejected"
      survey_how_was_it: "great" | "okay" | "not_for_me"
      survey_met: "none" | "1_2" | "3_5" | "6_plus"
      survey_would_have_gone: "yes" | "no" | "wasnt_going"
      withdraw_reason: "cancelled" | "postponed" | "takedown" | "other"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      confirmation_kind: ["we_met", "keep_in_touch"],
      contact_kind: ["email", "sms"],
      convening: ["at_the_gathering", "a_spot_first", "after"],
      crew_kind: ["crew", "solo"],
      crew_state: ["forming", "spot_set", "live", "done", "dissolved"],
      entry_kind: ["free", "door", "ticketed"],
      gathering_category: [
        "live_music",
        "sport",
        "comedy",
        "games",
        "cycling",
        "running",
        "outdoors",
        "markets",
      ],
      gathering_flag_kind: [
        "date_changed",
        "rescheduled",
        "postponed",
        "cancelled",
        "missing",
      ],
      gathering_source: ["ticketmaster", "manual", "ai", "city"],
      gender: ["woman", "man", "nonbinary", "undisclosed"],
      group_link_kind: ["everyone", "women_only"],
      invite_status: ["sent", "accepted", "declined", "expired", "withdrawn"],
      keep_status: ["open", "accepted", "declined", "withdrawn"],
      list_tab: ["events", "community"],
      message_kind: ["system", "user", "arrival"],
      notification_kind: [
        "digest",
        "room_open",
        "plan_status",
        "day_of",
        "next_morning",
        "room_activity",
        "invite",
        "solo_proposal",
        "keep_request",
        "chat_message",
      ],
      outbound_kind: ["threshold", "survey"],
      photo_status: ["pending", "approved", "needs_review", "rejected"],
      publish_mark: ["publish", "never"],
      publish_outcome: ["published", "skipped"],
      report_reason: ["uncomfortable", "not_who_they_said", "under_19", "spam"],
      report_status: ["open", "auto_hidden", "actioned", "dismissed"],
      report_target: ["person", "crew", "message"],
      series_cadence: ["weekly", "fortnightly", "monthly"],
      solo_proposal_status: [
        "open",
        "accepted",
        "declined",
        "withdrawn",
        "expired",
        "closed",
      ],
      solo_visibility: ["everyone", "women_only"],
      squad_name_status: ["pending", "approved", "rejected"],
      suggestion_status: ["pending", "approved", "rejected"],
      survey_how_was_it: ["great", "okay", "not_for_me"],
      survey_met: ["none", "1_2", "3_5", "6_plus"],
      survey_would_have_gone: ["yes", "no", "wasnt_going"],
      withdraw_reason: ["cancelled", "postponed", "takedown", "other"],
    },
  },
} as const
