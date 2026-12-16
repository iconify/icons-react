import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/k/klve6xbmg.css';
import '../../css/m/mc0pi-b7t.css';
import '../../css/j/jyfkehbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGkdXI6drt" x1="10.1" x2="16.1" y1="1.71" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGkdXI6drt)" class="klve6xbmg"/><path class="mc0pi-b7t wm-a"/><path class="jyfkehbwd wm-shine"/></g>`,
		"fallback": "withicons-utsav:shrimp",
	});
}

export default Component;
