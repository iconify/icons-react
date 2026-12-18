import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cs52arb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cs52arb8y"/>`,
		"fallback": "kubai-line:line-squiggle",
	});
}

export default Component;
