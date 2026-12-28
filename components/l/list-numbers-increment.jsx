import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/ji_biacks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ji_biacks"/>`,
		"fallback": "tabler:list-numbers-increment",
	});
}

export default Component;
