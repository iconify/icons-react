import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wj-ne3bzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wj-ne3bzf"/>`,
		"fallback": "qingicon:sd-card",
	});
}

export default Component;
