import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c5f5uxb3v.css';
import '../../css/q/q6usuib9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="c5f5uxb3v"/><path class="q6usuib9f"/>`,
		"fallback": "pikaicons:fire-contrast",
	});
}

export default Component;
