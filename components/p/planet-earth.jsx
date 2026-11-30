import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wqnmq9bbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wqnmq9bbw"/>`,
		"fallback": "esoteric:planet-earth",
	});
}

export default Component;
