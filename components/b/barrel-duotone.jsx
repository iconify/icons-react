import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iatdaz3kn.css';
import '../../css/n/nsdazjw0v.css';
import '../../css/y/y0ktji8za.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="iatdaz3kn"/><path class="nsdazjw0v"/><path class="y0ktji8za"/></g>`,
		"fallback": "lucide-extended:barrel-duotone",
	});
}

export default Component;
