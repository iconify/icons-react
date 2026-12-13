import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hfurlqbqh.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hfurlqbqh"/>`,
		"fallback": "pinhead:book-with-heart",
	});
}

export default Component;
