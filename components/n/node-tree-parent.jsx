import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q77n16b2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q77n16b2h"/>`,
		"fallback": "qingicon:node-tree-parent",
	});
}

export default Component;
