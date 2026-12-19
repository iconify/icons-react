import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d8cc89ywe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d8cc89ywe"/>`,
		"fallback": "qingicon:circle-image-arrow-up",
	});
}

export default Component;
