import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yilsdo17d.css';

const viewBox = {"width":298,"height":56.4};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yilsdo17d"/>`,
		"fallback": "thesvg-color:casio",
	});
}

export default Component;
