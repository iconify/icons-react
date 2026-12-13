import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vqz7flb0x.css';
import '../../css/t/t245-n7sy.css';
import '../../css/w/wvv_osxge.css';
import '../../css/k/km5x24yio.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGX2BrbeAe" x1="47.278" x2="74.225" y1="48.093" y2="95.252" gradientUnits="userSpaceOnUse"><stop offset="0" class="vqz7flb0x"/><stop offset="1" class="t245-n7sy"/></linearGradient><linearGradient id="SVG5Nq0wEml" x1="722.959" x2="1876.248" y1="-97.048" y2="1530.561" gradientUnits="userSpaceOnUse"><stop offset="0" class="vqz7flb0x"/><stop offset="1" class="t245-n7sy"/></linearGradient></defs><path fill="url(#SVGX2BrbeAe)" class="wvv_osxge"/><path fill="url(#SVG5Nq0wEml)" class="km5x24yio"/>`,
		"fallback": "devicon:plausible",
	});
}

export default Component;
