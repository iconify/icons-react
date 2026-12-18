import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwq7ypgmd.css';
import '../../css/y/y38v8kbuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nwq7ypgmd"/><line x1="8.5" x2="8.5" y1="16.5" y2="12.5"/><path class="y38v8kbuh"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:chart-bar-off",
	});
}

export default Component;
