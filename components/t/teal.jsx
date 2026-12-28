import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vjm3-21js.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vjm3-21js"/>`,
		"fallback": "devicon-plain:teal",
	});
}

export default Component;
