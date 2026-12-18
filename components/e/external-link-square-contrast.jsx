import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y1vbv3zde.css';
import '../../css/x/x_x6996ki.css';
import '../../css/x/x8h_nlmej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y1vbv3zde"/><path class="x_x6996ki"/><path class="x8h_nlmej"/>`,
		"fallback": "pikaicons:external-link-square-contrast",
	});
}

export default Component;
