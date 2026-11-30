import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sh69dwy0x.css';
import '../../css/w/w-svgkbfj.css';
import '../../css/e/el0adrk2r.css';
import '../../css/p/pzd7bbsli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4lC8wedG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sh69dwy0x"/></mask><g mask="url(#SVG4lC8wedG)"><path class="w-svgkbfj"/><path class="el0adrk2r"/></g><path class="pzd7bbsli"/></g>`,
		"fallback": "kineticons:search-filled",
	});
}

export default Component;
