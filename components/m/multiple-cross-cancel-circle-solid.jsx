import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j720avbtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="j720avbtr"/>`,
		"fallback": "pikaicons:multiple-cross-cancel-circle-solid",
	});
}

export default Component;
