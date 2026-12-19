import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p2__vzm1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p2__vzm1p"/>`,
		"fallback": "fmicon:arrow-up-2-twotone",
	});
}

export default Component;
