import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c1go3nske.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c1go3nske"/>`,
		"fallback": "qingicon:circle-cross-line-dots",
	});
}

export default Component;
