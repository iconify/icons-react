import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jrjwq9bxp.css';
import '../../css/s/sfqzievji.css';
import '../../css/z/zjdi51b6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgMVGddQp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jrjwq9bxp"/></mask><g mask="url(#SVGgMVGddQp)"><path class="sfqzievji"/><path class="zjdi51b6h"/></g></g>`,
		"fallback": "kineticons:heart-pulse-filled",
	});
}

export default Component;
