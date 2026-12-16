import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/r/rhc3a6x6a.css';
import '../../css/s/sndik8byx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGhoRfgcVF" x1="8.87" x2="14.87" y1="7.5" y2="20.75" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGhoRfgcVF)" class="rhc3a6x6a"/><path class="sndik8byx wm-shine"/></g>`,
		"fallback": "withicons-utsav:signal-high",
	});
}

export default Component;
