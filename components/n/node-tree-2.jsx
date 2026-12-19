import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ngp-ywb1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ngp-ywb1h"/>`,
		"fallback": "qingicon:node-tree-2",
	});
}

export default Component;
