import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n81f_-byd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n81f_-byd"/>`,
		"fallback": "qingicon:square-text-to-image",
	});
}

export default Component;
