import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pzhuvqbsg.css';
import '../../css/q/q13af7t1j.css';
import '../../css/u/updi-jn1e.css';
import '../../css/e/e7ktdqbdu.css';
import '../../css/n/n2gwj9b2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG0f3ALbcO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pzhuvqbsg"/><path class="q13af7t1j"/><path class="updi-jn1e"/></mask><g mask="url(#SVG0f3ALbcO)"><path class="e7ktdqbdu"/><path class="n2gwj9b2x"/></g></g>`,
		"fallback": "kineticons:factory-filled",
	});
}

export default Component;
