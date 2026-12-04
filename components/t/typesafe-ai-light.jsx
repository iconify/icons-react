import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bi8ekvb8x.css';

const viewBox = {"width":98.9,"height":144};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="bi8ekvb8x"/>`,
		"fallback": "thesvg-color:typesafe-ai-light",
	});
}

export default Component;
