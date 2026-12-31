import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z4y1bbc0i.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z4y1bbc0i"/>`,
		"fallback": "devicon:espressif",
	});
}

export default Component;
