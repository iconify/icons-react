import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c95qabccq.css';
import '../../css/w/w9dbbcbwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c95qabccq"/><path class="w9dbbcbwt"/>`,
		"fallback": "pikaicons:search-duo-solid",
	});
}

export default Component;
