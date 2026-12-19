import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gc0wqvbpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gc0wqvbpj"/>`,
		"fallback": "qingicon:whiteboard-chart",
	});
}

export default Component;
