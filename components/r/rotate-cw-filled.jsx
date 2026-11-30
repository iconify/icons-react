import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/xehqfdynx.css';
import '../../css/q/qrq72_-8x.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGvh3xAezr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xehqfdynx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qrq72_-8x"/></g></mask><rect mask="url(#SVGvh3xAezr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:rotate-cw-filled",
	});
}

export default Component;
