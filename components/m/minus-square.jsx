import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ggim-7wxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ggim-7wxz"/>`,
		"fallback": "pikaicons:minus-square",
	});
}

export default Component;
