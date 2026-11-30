import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/yhq-9aczm.css';
import '../../css/o/og-c-8hch.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG5xRUGeeE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yhq-9aczm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="og-c-8hch"/></g></mask><rect mask="url(#SVG5xRUGeeE)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:letter-r-filled",
	});
}

export default Component;
