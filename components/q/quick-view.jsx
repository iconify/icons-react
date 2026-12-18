import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dojni1e9r.css';
import '../../css/m/m4lv02fvg.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dojni1e9r"/><path class="m4lv02fvg"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:quick-view",
	});
}

export default Component;
