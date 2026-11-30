import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/ty5g8sb5v.css';
import '../../css/y/y2ss8f8hr.css';
import '../../css/p/p_rhvsitm.css';
import '../../css/r/rwtelcbiy.css';
import '../../css/x/xbpvh2b_f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGXWXBf2ML" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ty5g8sb5v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y2ss8f8hr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p_rhvsitm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rwtelcbiy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xbpvh2b_f"/></g></mask><rect mask="url(#SVGXWXBf2ML)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:picture-in-picture-arrow-filled",
	});
}

export default Component;
