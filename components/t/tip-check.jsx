import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qolx41b6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qolx41b6o"/>`,
		"fallback": "qingicon:tip-check",
	});
}

export default Component;
