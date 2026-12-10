import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/frx9eixeb.css';
import '../../css/t/teil2cbhv.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="frx9eixeb"/><path class="teil2cbhv"/></g>`,
		"fallback": "pullo:flag-slash-duotone",
	});
}

export default Component;
