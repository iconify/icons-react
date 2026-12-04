import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/orl2yaceo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="orl2yaceo"/>`,
		"fallback": "thesvg-color:meson",
	});
}

export default Component;
