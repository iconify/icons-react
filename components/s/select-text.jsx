import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vn1a9mbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vn1a9mbbh"/>`,
		"fallback": "qingicon:select-text",
	});
}

export default Component;
