import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sx8wuyq_k.css';
import '../../css/a/a3d9irxiw.css';
import '../../css/q/qguouz1ab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMBNizc2Z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sx8wuyq_k"/></mask><g mask="url(#SVGMBNizc2Z)"><path class="a3d9irxiw"/><path class="qguouz1ab"/></g></g>`,
		"fallback": "kineticons:donut-filled",
	});
}

export default Component;
