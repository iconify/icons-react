import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qgkjp2bju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qgkjp2bju"/>`,
		"fallback": "qingicon:album-plus",
	});
}

export default Component;
