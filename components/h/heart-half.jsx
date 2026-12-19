import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/apeqj3wcu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="apeqj3wcu"/>`,
		"fallback": "qingicon:heart-half",
	});
}

export default Component;
