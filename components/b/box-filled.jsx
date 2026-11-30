import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bf68sf1sh.css';
import '../../css/z/zo9a0n59x.css';
import '../../css/f/fp36rdb6s.css';
import '../../css/u/ueukte7_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG10vBC4jp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bf68sf1sh"/><path class="zo9a0n59x"/></mask><g mask="url(#SVG10vBC4jp)"><path class="fp36rdb6s"/><path class="ueukte7_g"/></g></g>`,
		"fallback": "kineticons:box-filled",
	});
}

export default Component;
