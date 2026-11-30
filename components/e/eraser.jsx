import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j38upr72o.css';
import '../../css/y/yqiu7jg0q.css';
import '../../css/j/jree3hqww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j38upr72o"/><path class="yqiu7jg0q"/><path class="jree3hqww"/></g>`,
		"fallback": "kubai-line:eraser",
	});
}

export default Component;
