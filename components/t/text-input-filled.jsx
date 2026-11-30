import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/r73pyyblg.css';
import '../../css/j/jb4ve5bfx.css';
import '../../css/z/z6ovbcf7s.css';
import '../../css/o/ophx7tuyi.css';
import '../../css/d/d2gpzsh-s.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG0ouoxeZG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r73pyyblg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jb4ve5bfx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z6ovbcf7s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ophx7tuyi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d2gpzsh-s"/></g></mask><rect mask="url(#SVG0ouoxeZG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:text-input-filled",
	});
}

export default Component;
