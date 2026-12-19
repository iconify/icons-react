import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gd0d5lb6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gd0d5lb6o"/>`,
		"fallback": "qingicon:justify-content-flex-end",
	});
}

export default Component;
