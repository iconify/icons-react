import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xfc_ojboe.css';
import '../../css/q/q2r8nvtxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xfc_ojboe"/><path class="q2r8nvtxp"/><line x1="18" x2="18" y1="7" y2="13.5"/></g>`,
		"fallback": "nodo:global-warming",
	});
}

export default Component;
