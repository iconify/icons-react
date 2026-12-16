import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kx4bdm8do.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kx4bdm8do"/>`,
		"fallback": "iconaut:reduce-motion-solid",
	});
}

export default Component;
