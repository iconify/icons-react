import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kbdpb2-ln.css';
import '../../css/e/e0agzo0rg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kbdpb2-ln"/><path class="e0agzo0rg"/>`,
		"fallback": "pikaicons:credit-card-duo-solid",
	});
}

export default Component;
