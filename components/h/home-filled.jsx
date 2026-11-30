import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w33-3qb-v.css';
import '../../css/n/ntc7-qbdw.css';
import '../../css/o/oosk63j6m.css';
import '../../css/r/rsz0qg1fl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdDkAdcTO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w33-3qb-v"/></mask><g mask="url(#SVGdDkAdcTO)"><path class="ntc7-qbdw"/><path class="oosk63j6m"/></g><path class="rsz0qg1fl"/></g>`,
		"fallback": "kineticons:home-filled",
	});
}

export default Component;
