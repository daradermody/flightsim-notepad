import {Checklist} from '../ChecklistRenderer.tsx'

export const bn2Checklist: Checklist = {
  aircraft: 'BN2',
  sections: [
    {
      name: 'Pre-start',
      checklistItems: [
        {name: 'Parking brake', expectedState: 'On'},
        {name: 'Covers and chocks', expectedState: 'Off'},
        {name: 'Electrics', expectedState: 'On'},
        {name: 'Warning & marker lamps', expectedState: 'Tested'},
        {name: 'Nav light', expectedState: 'On'},
        {name: 'Passenger signs', expectedState: 'On'},
        {name: 'Radios', expectedState: 'Tuned'},
        {name: 'Altimeter', expectedState: 'Set'},
        {name: 'Cruise alt', expectedState: 'Set'},
        {name: 'Transponder', expectedState: 'Standby'},
        {name: 'Fuel quantity', expectedState: 'Checked'},
      ]
    },
    {
      name: 'Pre-engine start',
      checklistItems: [
        {name: 'Throttle', expectedState: 'Closed'},
        {name: 'Props', expectedState: 'Full forward'},
        {name: 'Mixture', expectedState: 'Full rich'},
        {name: 'Starter isolate', expectedState: 'External'},
        {name: 'Beacon', expectedState: 'On'},
      ]
    },
    {
      name: 'Engine start (x2)',
      checklistItems: [
        {name: 'Fuel petcock', expectedState: 'Forward'},
        {name: 'Fuel pump', expectedState: 'On'},
        {name: 'Fuel pressure', expectedState: 'Green'},
        {name: 'Cycle throttle 2-3 times'},
        {name: 'Throttle', expectedState: '25%'},
        {name: 'Left magneto', expectedState: 'On'},
        {name: 'Starter', expectedState: 'On'},
        {name: 'Right magneto', expectedState: 'On'},
        {name: 'Engine RPM', expectedState: '1200 RPM'},
        {name: 'Positive oil pressure', expectedState: 'Checked'},
      ]
    },
    {
      name: 'After start',
      checklistItems: [
        {name: 'Fuel pumps', expectedState: 'On'},
        {name: 'Starter isolate', expectedState: 'Off'},
        {name: 'Generators', expectedState: 'On'},
        {name: 'Ammeter', expectedState: 'Checked'},
        {name: 'Gyro', expectedState: 'Between 3–5" Hg'},
        {name: 'Oil pressure', expectedState: '>30 lb/in²'},
        {name: 'Anti-ice', expectedState: 'As required'},
        {name: 'Trim (2)', expectedState: 'TO'},
        {name: 'Flaps', expectedState: 'Cycled then TO'},
        {name: 'Engine instruments', expectedState: 'Checked'},
      ]
    },
    {
      name: 'Takeoff',
      checklistItems: [
        {name: 'Carburettor temp', expectedState: 'Checked'},
        {name: 'Landing lights', expectedState: 'On'},
        {name: 'Transponder', expectedState: 'Alt'},
        {name: 'Fuel pumps', expectedState: 'On'},
        {name: 'Vr', expectedState: '65 kts', separated: true},
      ]
    },
    {
      name: 'Climb',
      checklistItems: [
        {name: 'Flaps', expectedState: 'Up'},
        {name: 'Fuel pumps', expectedState: 'Off'},
        {name: 'Climb power', expectedState: '25"Hg/2500 RPM'},
        {name: 'Carburettor temp', expectedState: 'Checked'},
        {name: 'Lean mixture'},
        {name: 'Vy', expectedState: '95 kts', separated: true},
      ]
    },
    {
      name: 'Cruise',
      checklistItems: [
        {name: 'Cruise power', expectedState: '23"Hg/2300 RPM'},
        {name: 'Carburettor temp', expectedState: 'Checked'},
        {name: 'Lean mixture'},
      ]
    },
    {
      name: 'Descent',
      checklistItems: [
        {name: 'Mixture', expectedState: 'Full rich'},
        {name: 'Throttle', expectedState: 'High idle (15"Hg)'},
        {name: 'Props', expectedState: 'Full forward'},
        {name: 'Carburettor temp', expectedState: 'Checked'},
        {name: 'Altimeter', expectedState: 'Set'},
      ]
    },
    {
      name: 'Approach',
      checklistItems: [
        {name: 'Fuel pumps', expectedState: 'On'},
        {name: 'Flaps', expectedState: 'Full'},
        {name: 'Vapp', expectedState: '60'},
      ]
    },
    {
      name: 'After landing',
      checklistItems: [
        {name: 'Flaps', expectedState: 'Up'},
        {name: 'Fuel pumps', expectedState: 'Off'},
        {name: 'Landing lights', expectedState: 'Off'},
        {name: 'Transponder', expectedState: 'Standby'},
      ]
    },
    {
      name: 'Shutdown',
      checklistItems: [
        {name: 'Mixture', expectedState: 'Cutoff'},
        {name: 'Magnetos', expectedState: 'Off'},
        {name: 'Generators', expectedState: 'Off'},
        {name: 'Battery', expectedState: 'Off'},
        {name: 'Covers and chocks', expectedState: 'Inserted'},
      ]
    }
  ]
}
