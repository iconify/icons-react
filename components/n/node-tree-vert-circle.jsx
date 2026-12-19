import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xyd9py0cw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xyd9py0cw"/>`,
		"fallback": "qingicon:node-tree-vert-circle",
	});
}

export default Component;
