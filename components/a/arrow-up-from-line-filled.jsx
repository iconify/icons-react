import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/prckr-bzl.css';
import '../../css/v/vc1mckb3d.css';
import '../../css/q/qik8460ao.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGFdN8R6Zh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="prckr-bzl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vc1mckb3d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qik8460ao"/></g></mask><rect mask="url(#SVGFdN8R6Zh)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-up-from-line-filled",
	});
}

export default Component;
