import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ftk_-lb5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ftk_-lb5k"/>`,
		"fallback": "qingicon:circle-image-big-arrow-up",
	});
}

export default Component;
