import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nxvghg44i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nxvghg44i"/>`,
		"fallback": "qingicon:char-circle-letter-o",
	});
}

export default Component;
