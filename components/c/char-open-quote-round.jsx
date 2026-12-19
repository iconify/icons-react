import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/unlcc2-hu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="unlcc2-hu"/>`,
		"fallback": "qingicon:char-open-quote-round",
	});
}

export default Component;
