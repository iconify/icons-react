import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nzs4twbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nzs4twbvh"/>`,
		"fallback": "nodo:necklace",
	});
}

export default Component;
