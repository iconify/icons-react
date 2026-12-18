import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q38psr9dl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="14.5" x2="14.5" y1="3" y2="9.5"/><path class="q38psr9dl"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:download-off",
	});
}

export default Component;
