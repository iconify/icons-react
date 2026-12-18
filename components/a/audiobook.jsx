import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e09qgxb-c.css';
import '../../css/m/megnn-2md.css';
import '../../css/i/ik-_o0brg.css';
import '../../css/j/j1i1u7b2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e09qgxb-c"/><rect class="megnn-2md"/><rect class="ik-_o0brg"/><path class="j1i1u7b2s"/><line x1="12" x2="12" y1="12" y2="20.25"/></g>`,
		"fallback": "nodo:audiobook",
	});
}

export default Component;
