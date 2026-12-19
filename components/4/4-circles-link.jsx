import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v40x-ab4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v40x-ab4f"/>`,
		"fallback": "qingicon:4-circles-link",
	});
}

export default Component;
