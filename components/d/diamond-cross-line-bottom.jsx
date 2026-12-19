import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u80327bro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u80327bro"/>`,
		"fallback": "qingicon:diamond-cross-line-bottom",
	});
}

export default Component;
