import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1mgxbc4v.css';
import '../../css/k/kevb38n8o.css';
import '../../css/u/u-h1a0bzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i1mgxbc4v"/><path class="kevb38n8o"/><circle class="u-h1a0bzr"/></g>`,
		"fallback": "nodo:blazer",
	});
}

export default Component;
