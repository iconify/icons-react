import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ky7e17b2d.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ky7e17b2d"/>`,
		"fallback": "devicon-plain:circle",
	});
}

export default Component;
