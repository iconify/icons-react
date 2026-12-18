import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2-unm56h.css';
import '../../css/q/qvfuwcsgi.css';
import '../../css/u/u53xnrbzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f2-unm56h"/><path class="qvfuwcsgi"/><path class="u53xnrbzn"/></g>`,
		"fallback": "nodo:pacifier",
	});
}

export default Component;
