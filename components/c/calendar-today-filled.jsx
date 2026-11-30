import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/iknn2qpsx.css';
import '../../css/p/pno95hhyp.css';
import '../../css/q/q2x1e72xa.css';
import '../../css/f/fb_pykb9f.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdufidc2k" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="iknn2qpsx"/><path class="pno95hhyp"/><path class="q2x1e72xa"/><path class="fb_pykb9f"/></mask><g mask="url(#SVGdufidc2k)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:calendar-today-filled",
	});
}

export default Component;
