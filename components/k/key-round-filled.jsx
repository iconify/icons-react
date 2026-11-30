import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/wmg7jcbiu.css';
import '../../css/p/p632rq1vs.css';
import '../../css/u/u4tymacwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGrfpuzeZb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wmg7jcbiu"/></mask><g mask="url(#SVGrfpuzeZb)"><path class="p632rq1vs"/><path class="u4tymacwu"/></g></g>`,
		"fallback": "kineticons:key-round-filled",
	});
}

export default Component;
