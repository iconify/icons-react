import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sxhv6ibpa.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sxhv6ibpa"/>`,
		"fallback": "devicon:mikrotik",
	});
}

export default Component;
