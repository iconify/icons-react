import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hrr108szo.css';
import '../../css/m/m7q9qwbrz.css';
import '../../css/a/a-nmdml3a.css';
import '../../css/z/z2cu1n7fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGpQUlJecb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hrr108szo"/><path class="m7q9qwbrz"/></mask><g mask="url(#SVGpQUlJecb)"><path class="a-nmdml3a"/><path class="z2cu1n7fz"/></g></g>`,
		"fallback": "kineticons:banknote-filled",
	});
}

export default Component;
