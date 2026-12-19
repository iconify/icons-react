import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nl4y16bth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nl4y16bth"/>`,
		"fallback": "qingicon:axis-3d-xz",
	});
}

export default Component;
