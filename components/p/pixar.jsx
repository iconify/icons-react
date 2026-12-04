import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hfrzivbny.css';

const viewBox = {"width":667,"height":108};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hfrzivbny"/>`,
		"fallback": "thesvg-color:pixar",
	});
}

export default Component;
