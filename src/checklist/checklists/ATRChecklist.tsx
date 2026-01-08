import {Checklist} from '../ChecklistRenderer.tsx'

export const atrChecklist: Checklist = {
  aircraft: 'ATR',
  sections: [
    {
      name: 'Before start',
      checklistItems: [
        {name: 'Ground setup'},
        {name: 'Battery', expectedState: 'On'},
        {name: 'External power', expectedState: 'On'},
      ]
    },
    {
      name: 'Overhead panel',
      checklistItems: [
        {name: 'Pump xfeed', expectedState: 'Tested and on'},
        {name: 'Eng 1 fire test'},
        {name: 'Nav light'},
        {name: 'Signs'},
        {name: 'Test hydraulics'},
        {name: 'Test annunciator lights'},
        {name: 'Eng 2 fire test'},
        {name: 'No white', expectedState: 'Except probes'}
      ]
    },
    {
      name: 'Pedestal, panel, glareshield',
      checklistItems: [
        {name: 'Test ATPCS'},
        {name: 'TCAS overlay', expectedState: 'Above'},
        {name: 'Test W/X'},
        {name: 'W/X', expectedState: 'Standby, +4.5°'},
        {name: 'Test APM and ICE'},
        {name: 'Power', expectedState: 'TO'},
        {name: 'Trim', expectedState: 'Neutral', separated: true},
        {name: 'Flaps', expectedState: '0'},
        {name: 'Fuel used', expectedState: 'Reset'},
        {name: 'Recall warnings'},
        {name: 'Test GPWS', separated: true}
      ]
    },
    {
      name: 'EFB/FMS',
      checklistItems: [
        {name: 'Fetch ATIS'},
        {name: 'Altimeter', expectedState: 'Set'},
        {name: 'Request clearance'},
        {name: 'Import OFP'},
        {name: 'Load aircraft'},
        {name: 'Weights and PERF INIT', expectedState: 'Checked'},
        {name: 'Enter SIDs and STARs'},
        {name: 'Flight plan', expectedState: 'Checked'},
        {name: 'Fuel', expectedState: 'Checked'},
        {name: 'Final cockpit prep C/L'}
      ]
    },
    {
      name: 'Hotel mode',
      checklistItems: [
        {name: 'Service door', expectedState: 'Closed'},
        {name: 'Prop brake', expectedState: 'Enabled'},
        {name: 'Wing light', expectedState: 'On'},
        {name: 'Starter', expectedState: 'A & B'},
        {name: 'Start 2'},
        {name: 'Feather 2', expectedState: 'At 10% NH'},
        {name: 'Starter', expectedState: 'Off at 45% NH'},
        {name: 'External power', expectedState: 'Off'},
        {name: 'Bleed', expectedState: 'Checked'},
        {name: 'Disconnect ext power'}
      ]
    },
    {
      name: 'Before propeller rotation',
      checklistItems: [
        {name: 'MFD PERF page'},
        {name: 'TO data', expectedState: 'Confirmed'},
        {name: 'Pitch trim', expectedState: 'Set'},
        {name: 'Doors and CDLS', expectedState: 'Closed'},
        {name: 'Beacon', expectedState: 'On'},
        {name: 'Before prop rotation C/L'}
      ]
    },
    {
      name: 'Before taxi',
      checklistItems: [
        {name: 'Request pushback'},
        {name: 'Remove chocks and brakes'},
        {name: 'Prop brake', expectedState: 'Off', separated: true},
        {name: 'Cond 2', expectedState: 'Auto when stabilized'},
        {name: 'Probe heating', expectedState: 'On'},
        {name: 'Anti-ice', expectedState: 'On in icing'},
        {name: 'Test anti-skid'},
        {name: 'Flaps', expectedState: '15'},
        {name: 'TRU', expectedState: 'On'},
        {name: 'Starter', expectedState: 'A & B', separated: true},
        {name: 'Start 1'},
        {name: 'Feather 1', expectedState: 'At 10% NH'},
        {name: 'Starter', expectedState: 'Off at 45% NH'},
        {name: 'Gen and bleed', expectedState: 'Checked'},
        {name: 'Cond 1', expectedState: 'Auto when stabilized'},
        {name: 'Sys pages', expectedState: 'Checked', separated: true},
        {name: 'Recall warnings'},
        {name: 'HDG + NAV mode'},
        {name: 'IAS + VNAV mode'},
        {name: 'Auto target speed'},
        {name: 'ACW', expectedState: 'Checked'},
        {name: 'Before taxi C/L'}
      ]
    },
    {
      name: 'Taxi',
      checklistItems: [
        {name: 'Taxi clearance'},
        {name: 'Taxi and TO lights', expectedState: 'On'},
        {name: 'TO config test', separated: true},
        {name: 'Taxi C/L'}
      ]
    },
    {
      name: 'Before takeoff',
      checklistItems: [
        {name: 'Notify cabin'},
        {name: 'MCDU PERF'},
        {name: 'Transponder', expectedState: 'On'},
        {name: 'W/X', expectedState: 'On if required'},
        {name: 'Gust lock', expectedState: 'Off'},
        {name: 'Landing lights'},
        {name: 'Strobe', separated: true},
        {name: 'Heading bug', expectedState: 'Centered'},
        {name: 'Before takeoff C/L'}
      ]
    },
    {
      name: 'Climb',
      checklistItems: [
        {name: 'V2+5', expectedState: 'Until accel'},
        {name: 'Gear', expectedState: 'Up'},
        {name: 'Yaw damper', expectedState: 'On'},
        {name: 'Taxi/TO light', expectedState: 'Off'},
        {name: 'Climb power', expectedState: 'Set (accel: 1000ft)', separated: true},
        {name: 'Flaps', expectedState: '0'},
        {name: 'AP', expectedState: 'Engage'},
        {name: 'After takeoff C/L'}
      ]
    },
    {
      name: 'Trans alt and FL100',
      checklistItems: [
        {name: 'Barometer', expectedState: 'Std'},
        {name: 'Signs, wing and landing lights', expectedState: 'Off', separated: true},
        {name: 'Sys pages', expectedState: 'Checked'}
      ]
    },
    {
      name: 'Cruise',
      checklistItems: [
        {name: 'Cruise power'},
        {name: 'TCAS', expectedState: 'Below'},
        {name: 'W/X', expectedState: 'Below'}
      ]
    },
    {
      name: 'Descent',
      checklistItems: [
        {name: 'PERF data'},
        {name: 'ILS freq & course', expectedState: 'Set'},
        {name: 'Minima', expectedState: 'Set'},
        {name: 'Descent C/L', separated: true}
      ]
    },
    {
      name: 'FL100 and trans alt',
      checklistItems: [
        {name: 'Signs, wing and landing lights', expectedState: 'On'},
        {name: 'Check cabin pressure'},
        {name: 'Barometer', expectedState: 'Local', separated: true}
      ]
    },
    {
      name: 'Approach',
      checklistItems: [
        {name: 'Approach C/L'},
        {name: 'ILS source', separated: true},
        {name: 'APP mode'},
        {name: 'Heading bug', expectedState: 'Center on LOC'},
        {name: 'Flaps 15', expectedState: 'On GS'},
        {name: 'Gear', expectedState: 'Down'},
        {name: 'Power', expectedState: 'TO'},
        {name: 'Taxi/TO light', expectedState: 'On'},
        {name: 'Flaps', expectedState: '30'},
        {name: 'Before landing C/L'},
        {name: 'AP and YD', expectedState: 'Off', separated: true}
      ]
    },
    {
      name: 'After Landing',
      checklistItems: [
        {name: 'Flaps', expectedState: 'Up'},
        {name: 'Landing light', expectedState: 'Off'},
        {name: 'Transponder', expectedState: 'Standby'},
        {name: 'Strobe', expectedState: 'Off', separated: true},
        {name: 'Gust lock', separated: true},
        {name: 'W/X', expectedState: 'Standby'},
        {name: 'Probe heating', expectedState: 'Off'},
        {name: 'Anti-icing', expectedState: 'Off'},
        {name: 'TRU', expectedState: 'Off'}
      ]
    },
    {
      name: 'Parking',
      checklistItems: [
        {name: 'Taxi lights', expectedState: 'Off'},
        {name: 'Parking brake', expectedState: 'On'},
        {name: 'Engines', expectedState: 'Off/hotel'},
        {name: 'Fuel pumps', expectedState: 'Off'},
        {name: 'Overhead panel', expectedState: 'Restored', separated: true},
        {name: 'Signs', expectedState: 'Off'}
      ]
    }
  ]
}
