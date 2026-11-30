import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/lolxq32rt.css';
import '../../css/y/y74zyprxs.css';
import '../../css/c/cf2chyblt.css';
import '../../css/h/hjkp8vjuf.css';
import '../../css/u/uragy736b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGi9rRbd7S" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="lolxq32rt"/></mask><mask id="SVGevaT4clY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="y74zyprxs"/></mask><g mask="url(#SVGi9rRbd7S)"><path class="cf2chyblt"/></g><path class="hjkp8vjuf"/><g mask="url(#SVGevaT4clY)"><path class="uragy736b"/></g></g>`,
		"fallback": "kineticons:circle-check-big-filled",
	});
}

export default Component;
