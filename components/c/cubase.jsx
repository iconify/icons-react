import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sx-4mdbxr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sx-4mdbxr"/>`,
		"fallback": "devicon:cubase",
	});
}

export default Component;
