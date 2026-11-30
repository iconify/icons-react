import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/c9er0ibyf.css';
import '../../css/m/myqeugbln.css';
import '../../css/r/rbu63mbgy.css';
import '../../css/v/vdre5g_ef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGy404s6IL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c9er0ibyf"/><path class="myqeugbln"/></mask><g mask="url(#SVGy404s6IL)"><path class="rbu63mbgy"/><path class="vdre5g_ef"/></g></g>`,
		"fallback": "kineticons:folder-search-2-filled",
	});
}

export default Component;
