import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/km6_86b3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="km6_86b3k"/>`,
		"fallback": "qingicon:shape-triangle-left-flip",
	});
}

export default Component;
