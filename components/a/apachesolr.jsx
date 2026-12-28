import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g0qo4mbrm.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g0qo4mbrm"/>`,
		"fallback": "devicon:apachesolr",
	});
}

export default Component;
