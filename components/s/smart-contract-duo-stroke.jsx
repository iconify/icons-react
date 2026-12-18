import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fd0mxhbci.css';
import '../../css/z/zm20zu2_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fd0mxhbci"/><path class="zm20zu2_b"/>`,
		"fallback": "pikaicons:smart-contract-duo-stroke",
	});
}

export default Component;
