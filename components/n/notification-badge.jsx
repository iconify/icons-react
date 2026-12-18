import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-6liz30f.css';
import '../../css/y/ybufkabpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h-6liz30f"/><circle class="ybufkabpo"/></g>`,
		"fallback": "nodo:notification-badge",
	});
}

export default Component;
