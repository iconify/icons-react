import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/en7tnyb0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="en7tnyb0d"/>`,
		"fallback": "qingicon:cloud-yen",
	});
}

export default Component;
