import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/h69khy9ca.css';
import '../../css/a/anzur7mth.css';
import '../../css/m/mpjdm200q.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG792wXaZf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h69khy9ca"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="anzur7mth"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mpjdm200q"/></g></mask><rect mask="url(#SVG792wXaZf)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:clef-alto-filled",
	});
}

export default Component;
