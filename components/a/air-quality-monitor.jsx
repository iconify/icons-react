import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/m/m8rqd6bnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="m8rqd6bnu"/><line x1="6.5" x2="13" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:air-quality-monitor",
	});
}

export default Component;
