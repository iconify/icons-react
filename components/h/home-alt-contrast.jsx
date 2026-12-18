import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pcout2bqe.css';
import '../../css/j/j4a2n0bks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pcout2bqe"/><path class="j4a2n0bks"/>`,
		"fallback": "pikaicons:home-alt-contrast",
	});
}

export default Component;
