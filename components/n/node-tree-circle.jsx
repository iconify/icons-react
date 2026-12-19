import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/skpc44e8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="skpc44e8n"/>`,
		"fallback": "qingicon:node-tree-circle",
	});
}

export default Component;
