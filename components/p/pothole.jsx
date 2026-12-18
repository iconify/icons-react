import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bp7vrzyve.css';
import '../../css/s/sqn2b6bvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="7.5" y1="21" y2="3"/><line x1="21" x2="16.5" y1="21" y2="3"/><line x1="12" x2="12" y1="3.5" y2="5.5"/><line x1="12" x2="12" y1="8.5" y2="10.5"/><path class="bp7vrzyve"/><path class="sqn2b6bvc"/></g>`,
		"fallback": "nodo:pothole",
	});
}

export default Component;
