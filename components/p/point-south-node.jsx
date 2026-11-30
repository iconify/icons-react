import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cm94p2_4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cm94p2_4l"/>`,
		"fallback": "esoteric:point-south-node",
	});
}

export default Component;
