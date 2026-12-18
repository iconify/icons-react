import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_fkoeb3h.css';
import '../../css/c/ckv20ma8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s_fkoeb3h"/><line x1="12" x2="12" y1="5" y2="19"/><path class="ckv20ma8y"/></g>`,
		"fallback": "nodo:brain",
	});
}

export default Component;
