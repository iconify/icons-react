import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a4svoxb-c.css';

const viewBox = {"width":728.713,"height":190.5};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a4svoxb-c"/>`,
		"fallback": "thesvg-color:grupo-televisa",
	});
}

export default Component;
