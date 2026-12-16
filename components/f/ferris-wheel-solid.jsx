import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_y2s2g5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n_y2s2g5f"/>`,
		"fallback": "withicons:ferris-wheel-solid",
	});
}

export default Component;
