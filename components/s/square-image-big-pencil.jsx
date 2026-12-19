import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ogh7umk5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ogh7umk5n"/>`,
		"fallback": "qingicon:square-image-big-pencil",
	});
}

export default Component;
