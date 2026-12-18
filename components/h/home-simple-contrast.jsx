import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f031jxjlr.css';
import '../../css/y/y-7f4vbdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f031jxjlr"/><path class="y-7f4vbdd"/>`,
		"fallback": "pikaicons:home-simple-contrast",
	});
}

export default Component;
