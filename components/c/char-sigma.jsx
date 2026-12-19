import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fiqa8vbso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fiqa8vbso"/>`,
		"fallback": "qingicon:char-sigma",
	});
}

export default Component;
