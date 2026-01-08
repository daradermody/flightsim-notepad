import {Checklist} from '../ChecklistRenderer.tsx'

export const dhc6Checklist: Checklist = {
  aircraft: 'DHC6',
  sections: [
    {
      name: 'Before Start',
      checklistItems: [
        {name: 'Electricity', expectedState: 'On'},
        {name: 'Fuel', expectedState: 'Checked'},
        {name: 'Lights', expectedState: 'Set'},
        {name: 'Emergency lighting', expectedState: 'Checked'},
        {name: 'ATIS', expectedState: 'Fetched'},
        {name: 'Clearance', expectedState: 'Obtained'},
        {name: 'Transponder', expectedState: 'Standby'},
        {name: 'Initial altitude', expectedState: 'Set'},
      ]
    },
    {
      name: 'Start',
      checklistItems: [
        {name: 'Props', expectedState: 'Full forward'},
        {name: 'Beacon', expectedState: 'On'},
        {name: 'Fuel boost pump', expectedState: 'On', separated: true},
        {name: 'Starter', expectedState: 'Engaged'},
        {name: 'Fuel lever', expectedState: 'On at 14% Ng'},
        {name: 'Ng', expectedState: '42% Checked'},
      ]
    },
    {
      name: 'After Start',
      checklistItems: [
        {name: 'Generators', expectedState: 'On'},
        {name: 'Battery load', expectedState: 'Checked'},
      ]
    },
    {
      name: 'Taxi',
      checklistItems: [
        {name: 'Taxi lights', expectedState: 'On'},
        {name: 'Anti-ice', expectedState: 'On below 10°C'},
        {name: 'Auto feather', expectedState: 'Armed'},
        {name: 'Flaps', expectedState: '10'},
        {name: 'TO trim', expectedState: 'Set'},
      ]
    },
    {
      name: 'Before Takeoff',
      checklistItems: [
        {name: 'Landing lights', expectedState: 'On'},
        {name: 'Strobe', expectedState: 'On'},
        {name: 'Transponder', expectedState: 'On'},
        {name: 'Rotate', expectedState: '75 kts', separated: true},
      ]
    },
    {
      name: 'Climb (400ft)',
      checklistItems: [
        {name: 'Flaps', expectedState: 'Up'},
        {name: 'Climb power', expectedState: 'Vy 100 kts'},
        {name: 'Taxi light', expectedState: 'Off'},
        {name: 'Auto feather', expectedState: 'Off'},
        {name: 'Landing lights', expectedState: 'Off', separated: true},
      ]
    },
    {
      name: 'Cruise',
      checklistItems: [
        {name: 'Cruise power', expectedState: '91 RPM'},
        {name: 'Cabin signs', expectedState: 'Set'},
        {name: 'Anti-ice', expectedState: 'Off'},
      ]
    },
    {
      name: 'Descent',
      checklistItems: [
        {name: 'Landing lights', expectedState: 'On'},
        {name: 'Cabin signs', expectedState: 'Set'},
        {name: 'Anti-ice', expectedState: '<10°C'},
        {name: 'Descent info', expectedState: 'Set (ILS)'},
      ]
    },
    {
      name: 'Approach',
      checklistItems: [
        {name: 'Prop levers', expectedState: 'Forward'},
        {name: 'Taxi light', expectedState: 'On'},
        {name: 'Flaps', expectedState: 'Set'},
      ]
    },
    {
      name: 'After Landing',
      checklistItems: [
        {name: 'Flaps', expectedState: 'Up'},
        {name: 'Transponder', expectedState: 'Standby', separated: true},
        {name: 'Landing lights', expectedState: 'Off'},
        {name: 'Strobe lights', expectedState: 'Off'},
        {name: 'Anti-ice', expectedState: 'Off'},
        {name: 'Taxi light', expectedState: 'Off', separated: true},
      ]
    },
    {
      name: 'Turnaround',
      checklistItems: [
        {name: 'Generators', expectedState: 'Off'},
        {name: 'Props', expectedState: 'Feather'},
        {name: 'Fuel', expectedState: 'Cutoff'},
        {name: 'Fuel pumps', expectedState: 'Off'},
        {name: 'Beacon', expectedState: 'Off'},
        {name: 'Initial altitude', expectedState: 'Set', separated: true},
        {name: 'Continue to Start checklist'},
      ]
    },
    {
      name: 'Shutdown',
      checklistItems: [
        {name: 'Generators', expectedState: 'Off'},
        {name: 'Fuel', expectedState: 'Cutoff'},
        {name: 'Fuel pumps', expectedState: 'Off'},
        {name: 'Beacon', expectedState: 'Off'},
        {name: 'Lights', expectedState: 'Off'},
        {name: 'Electricity', expectedState: 'Off'},
        {name: 'Control lock', expectedState: 'Installed'},
      ]
    }
  ]
}
