import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ni5_h2gqf.css';
import '../../css/t/te-aabcko.css';
import '../../css/s/sdzixob3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ni5_h2gqf"/><path class="te-aabcko"/><path class="sdzixob3b"/>`,
		"fallback": "pikaicons:bot-duo-stroke",
	});
}

export default Component;
