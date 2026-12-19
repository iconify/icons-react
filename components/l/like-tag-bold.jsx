import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dble-ccmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dble-ccmy"/>`,
		"fallback": "fmicon:like-tag-bold",
	});
}

export default Component;
