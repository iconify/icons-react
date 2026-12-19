import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/abb0obb5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="abb0obb5g"/>`,
		"fallback": "qingicon:drop-shadow-down-right",
	});
}

export default Component;
