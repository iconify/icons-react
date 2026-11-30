import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/n6bpeyk6y.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGnkl8hc2C" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="n6bpeyk6y"/></mask><g mask="url(#SVGnkl8hc2C)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`,
		"fallback": "kineticons:mail-filled",
	});
}

export default Component;
