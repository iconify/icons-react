import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/an5192bbt.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="an5192bbt"/>`,
		"fallback": "pinhead:happy-face-with-face-mask-in-circle-outline",
	});
}

export default Component;
