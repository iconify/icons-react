import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u0dlg6cia.css';
import '../../css/m/myh6kbc8e.css';
import '../../css/p/p07_jdgxj.css';
import '../../css/a/a6154nbnf.css';
import '../../css/n/n8j4qgbdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGzkTIUcRX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u0dlg6cia"/><path class="myh6kbc8e"/><path class="p07_jdgxj"/></mask><g mask="url(#SVGzkTIUcRX)"><path class="a6154nbnf"/><path class="n8j4qgbdl"/></g></g>`,
		"fallback": "kineticons:badge-indian-rupee-filled",
	});
}

export default Component;
