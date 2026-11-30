import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/tr5pgw_gx.css';
import '../../css/q/qrq72_-8x.css';
import '../../css/a/ajfbzvbnq.css';
import '../../css/v/vxr-ddbnw.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGstcNfd5P" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tr5pgw_gx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qrq72_-8x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ajfbzvbnq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vxr-ddbnw"/></g></mask><rect mask="url(#SVGstcNfd5P)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:refresh-cw-filled",
	});
}

export default Component;
