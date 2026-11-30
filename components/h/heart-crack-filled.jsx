import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fh72q4wgj.css';
import '../../css/c/cccfreuyp.css';
import '../../css/a/aoj63lb3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG6gwKL7GX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fh72q4wgj"/></mask><g mask="url(#SVG6gwKL7GX)"><path class="cccfreuyp"/><path class="aoj63lb3u"/></g></g>`,
		"fallback": "kineticons:heart-crack-filled",
	});
}

export default Component;
