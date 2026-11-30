import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wsctirbvr.css';
import '../../css/u/u8rsxm5qj.css';
import '../../css/j/j0cg7en4i.css';
import '../../css/w/wxlqdsqpp.css';
import '../../css/c/cw8x-tbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wsctirbvr"/><path class="u8rsxm5qj"/><path class="j0cg7en4i"/><path class="wxlqdsqpp"/><path class="cw8x-tbuj"/></g>`,
		"fallback": "kineticons:share-nodes",
	});
}

export default Component;
