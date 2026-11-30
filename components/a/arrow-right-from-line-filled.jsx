import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/nxab-kxlu.css';
import '../../css/s/sh_0abcpm.css';
import '../../css/i/im__e2oek.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG9alHleOi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nxab-kxlu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sh_0abcpm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="im__e2oek"/></g></mask><rect mask="url(#SVG9alHleOi)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-right-from-line-filled",
	});
}

export default Component;
