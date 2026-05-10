import {
  IconCode,
  IconCollege,
  IconDay,
  IconDownArrow,
  IconHome,
  IconMockProject,
  IconMenu,
  IconNight,
  IconRobot,
} from './IconsAssets';

import { MockProjectIconProps, IconHc } from './types';

const MockProjectIcon = ({ icon, ...rest }: MockProjectIconProps) => {
  switch (icon) {
    case IconHc.CODE:
      return <IconCode {...rest} />;
    case IconHc.COLLEGE:
      return <IconCollege {...rest} />;
    case IconHc.DAY:
      return <IconDay {...rest} />;
    case IconHc.DOWN_ARROW:
      return <IconDownArrow {...rest} />;
    case IconHc.HOME:
      return <IconHome {...rest} />;
    case IconHc.MOCKPROJECT:
      return <IconMockProject {...rest} />;
    case IconHc.MENU:
      return <IconMenu {...rest} />;
    case IconHc.NIGHT:
      return <IconNight {...rest} />;
    case IconHc.ROBOT:
      return <IconRobot {...rest} />;
    default:
      return null;
  }
};

export default MockProjectIcon;
