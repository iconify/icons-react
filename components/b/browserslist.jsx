import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ngusr8b0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ngusr8b0j"/>`,
		"fallback": "simple-icons:browserslist",
	});
}

export default Component;
