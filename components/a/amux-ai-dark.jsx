import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yhrqsqb3n.css';

const viewBox = {"width":120,"height":90};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yhrqsqb3n"/>`,
		"fallback": "thesvg-color:amux-ai-dark",
	});
}

export default Component;
