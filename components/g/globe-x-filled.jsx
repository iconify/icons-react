import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/pxckhl6mu.css';
import '../../css/m/mln6_4b4f.css';
import '../../css/b/b1y7ktbrk.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjUK0wdzK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pxckhl6mu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mln6_4b4f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b1y7ktbrk"/></g></mask><rect mask="url(#SVGjUK0wdzK)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:globe-x-filled",
	});
}

export default Component;
