import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/um8jk1b6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="um8jk1b6k"/>`,
		"fallback": "qingicon:char-multiply",
	});
}

export default Component;
