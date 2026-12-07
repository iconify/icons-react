import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/arielbc4z.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="arielbc4z"/>`,
		"fallback": "pinhead:pixel-8",
	});
}

export default Component;
