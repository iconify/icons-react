import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/dhuhe7b6i.css';
import '../../css/k/k5xtufzbh.css';
import '../../css/j/jbz8vdrnc.css';
import '../../css/d/dch6bk3kv.css';
import '../../css/d/d8-u97snb.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGpR7Cc6c" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dhuhe7b6i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k5xtufzbh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jbz8vdrnc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dch6bk3kv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d8-u97snb"/></g></mask><rect mask="url(#SVGGpR7Cc6c)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:handshake-filled",
	});
}

export default Component;
