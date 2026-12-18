import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jqo1wib6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jqo1wib6v"/>`,
		"fallback": "kubai-line:shirt",
	});
}

export default Component;
