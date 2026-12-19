import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ch09t93bb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ch09t93bb"/>`,
		"fallback": "qingicon:squares-overlap-dots",
	});
}

export default Component;
