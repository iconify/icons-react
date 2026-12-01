import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i2zddut4y.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i2zddut4y"/>`,
		"fallback": "devicon-plain:chocolatey",
	});
}

export default Component;
