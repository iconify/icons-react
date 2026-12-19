import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sb7dunnmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sb7dunnmi"/>`,
		"fallback": "qingicon:book-open-2-text",
	});
}

export default Component;
