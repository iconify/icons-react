import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/j/jqrllzbtr.css';
import '../../css/m/md7y5h_6v.css';
import '../../css/d/d3f4k7b_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGCbow1rCf" x1="9" x2="15" y1="1.51" y2="21.97" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGCbow1rCf)" class="jqrllzbtr"/><path class="md7y5h_6v wm-a"/><path class="d3f4k7b_c wm-shine"/></g>`,
		"fallback": "withicons-utsav:ladybug",
	});
}

export default Component;
