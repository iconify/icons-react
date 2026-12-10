import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wy75d_p6d.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wy75d_p6d"/>`,
		"fallback": "devicon:freebsd",
	});
}

export default Component;
