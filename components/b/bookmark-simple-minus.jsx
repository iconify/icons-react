import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vqx5fdcxo.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vqx5fdcxo"/>`,
		"fallback": "pullo:bookmark-simple-minus",
	});
}

export default Component;
