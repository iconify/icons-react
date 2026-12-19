import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/od7mh6bpm.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="od7mh6bpm"/>`,
		"fallback": "devicon-plain:cilium",
	});
}

export default Component;
