import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/h/ht3fy73gj.css';
import '../../css/b/bp9c07rvs.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG0DxuQdUn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h2-2dgnfu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ht3fy73gj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bp9c07rvs"/></g></mask><rect mask="url(#SVG0DxuQdUn)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:separator-vertical-filled",
	});
}

export default Component;
