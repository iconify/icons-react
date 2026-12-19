import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/z/zoz3tlb8a.css';
import '../../css/y/y_l2wyb_w.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gu4evdwni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGj6bAVq9j" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="zoz3tlb8a"/><path class="y_l2wyb_w"/></mask><g mask="url(#SVGj6bAVq9j)" class="ft5dv1b6b"><path class="gu4evdwni"/></g>`,
		"fallback": "fmicon:target-bold",
	});
}

export default Component;
