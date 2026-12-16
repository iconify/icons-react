import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/ws4_b72zg.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ws4_b72zg"/>`,
		"fallback": "pinhead:happy-face-with-face-mask-in-circle",
	});
}

export default Component;
