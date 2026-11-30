import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fcufmeb8j.css';
import '../../css/j/jw-q84b-c.css';
import '../../css/k/ki-1m4b1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOfhEkbpL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fcufmeb8j"/></mask><g mask="url(#SVGOfhEkbpL)"><path class="jw-q84b-c"/><path class="ki-1m4b1n"/></g></g>`,
		"fallback": "kineticons:folder-bookmark-filled",
	});
}

export default Component;
