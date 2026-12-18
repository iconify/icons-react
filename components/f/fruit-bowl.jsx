import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/it-2e9b_p.css';
import '../../css/m/m_18d1gwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="it-2e9b_p"/><path class="m_18d1gwk"/></g>`,
		"fallback": "nodo:fruit-bowl",
	});
}

export default Component;
