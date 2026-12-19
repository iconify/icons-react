import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/twsr-0b2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="twsr-0b2t"/>`,
		"fallback": "qingicon:hand-swipe-left",
	});
}

export default Component;
