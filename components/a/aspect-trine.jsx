import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/chnh4o6vx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="chnh4o6vx"/>`,
		"fallback": "esoteric:aspect-trine",
	});
}

export default Component;
