import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p6h3q7b2u.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p6h3q7b2u"/>`,
		"fallback": "devicon-plain:squid",
	});
}

export default Component;
