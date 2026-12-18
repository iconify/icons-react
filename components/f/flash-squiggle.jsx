import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i2f0-actj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i2f0-actj"/>`,
		"fallback": "biskit:flash-squiggle",
	});
}

export default Component;
