import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ri-tlsbkm.css';
import '../../css/j/jkq1btb-j.css';
import '../../css/u/up3j0-vhj.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><radialGradient id="SVGnBiwzZVR" cx="-67.981" cy="793.199" r=".45" gradientTransform="rotate(225 -33786.013 98839.53)scale(-178.42489 242.83733)" gradientUnits="userSpaceOnUse"><stop offset="0" class="ri-tlsbkm"/><stop offset="1" class="jkq1btb-j"/></radialGradient></defs><path fill="url(#SVGnBiwzZVR)" class="up3j0-vhj"/>`,
		"fallback": "devicon:azureopenai",
	});
}

export default Component;
