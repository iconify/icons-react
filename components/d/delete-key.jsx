import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k_e74-_qk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k_e74-_qk"/><line x1="6.75" x2="11.75" y1="9.5" y2="14.5"/><line x1="11.75" x2="6.75" y1="9.5" y2="14.5"/></g>`,
		"fallback": "nodo:delete-key",
	});
}

export default Component;
