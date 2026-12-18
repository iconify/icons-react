import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f8bnpgb3l.css';
import '../../css/k/k_ug3bc9w.css';
import '../../css/n/ncfoqp6-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f8bnpgb3l"/><path class="k_ug3bc9w"/><path class="ncfoqp6-g"/></g>`,
		"fallback": "nodo:helping-hand",
	});
}

export default Component;
