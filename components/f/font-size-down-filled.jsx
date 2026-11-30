import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/e/epalj2blo.css';
import '../../css/d/dii2h1b3s.css';
import '../../css/j/j1a2c8bwj.css';
import '../../css/d/dhjxaem7f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGXaxpoeJw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="epalj2blo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dii2h1b3s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j1a2c8bwj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dhjxaem7f"/></g></mask><rect mask="url(#SVGXaxpoeJw)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:font-size-down-filled",
	});
}

export default Component;
