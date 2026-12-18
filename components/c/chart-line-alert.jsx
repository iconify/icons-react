import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cc3b-fdfh.css';
import '../../css/v/vfy1jiq0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cc3b-fdfh"/><path class="vfy1jiq0w"/></g>`,
		"fallback": "nodo:chart-line-alert",
	});
}

export default Component;
