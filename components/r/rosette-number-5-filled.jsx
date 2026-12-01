import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w_6kdj7xn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w_6kdj7xn"/>`,
		"fallback": "tabler:rosette-number-5-filled",
	});
}

export default Component;
