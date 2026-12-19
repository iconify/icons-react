import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/az3f00-zb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="az3f00-zb"/>`,
		"fallback": "qingicon:arrow-left-bracket",
	});
}

export default Component;
