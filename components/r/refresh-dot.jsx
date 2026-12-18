import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9_0_lq5t.css';
import '../../css/h/h5p28b3bs.css';
import '../../css/r/rkmvp3bny.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c9_0_lq5t"/><path class="h5p28b3bs"/><path class="rkmvp3bny"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:refresh-dot",
	});
}

export default Component;
