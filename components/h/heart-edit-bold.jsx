import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aim399y1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aim399y1t"/>`,
		"fallback": "fmicon:heart-edit-bold",
	});
}

export default Component;
