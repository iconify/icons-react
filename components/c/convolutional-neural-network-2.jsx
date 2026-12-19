import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qigr0sb6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qigr0sb6j"/>`,
		"fallback": "qingicon:convolutional-neural-network-2",
	});
}

export default Component;
