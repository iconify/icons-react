import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/js21keoky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="js21keoky"/>`,
		"fallback": "qingicon:char-circle-letter-t",
	});
}

export default Component;
