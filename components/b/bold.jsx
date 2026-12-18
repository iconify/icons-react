import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jusx4cpqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jusx4cpqf"/>`,
		"fallback": "kubai-line:bold",
	});
}

export default Component;
