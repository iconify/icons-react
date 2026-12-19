import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pksy2bccv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pksy2bccv"/>`,
		"fallback": "qingicon:node-tree-diagram",
	});
}

export default Component;
