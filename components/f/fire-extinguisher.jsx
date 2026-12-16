import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/x/x70zb7beq.css';
import '../../css/i/idciu1b9d.css';
import '../../css/a/ag9z2jbtt.css';
import '../../css/g/gh0plq6sh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwDlkokgZ" x1="11" x2="17" y1="1.51" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGwDlkokgZ)" class="x70zb7beq"/><path class="idciu1b9d wm-shine"/><path class="ag9z2jbtt wm-shine"/><path class="gh0plq6sh wm-shine"/></g>`,
		"fallback": "withicons-utsav:fire-extinguisher",
	});
}

export default Component;
