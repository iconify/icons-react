import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c99_0mb4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c99_0mb4i"/>`,
		"fallback": "qingicon:broom",
	});
}

export default Component;
