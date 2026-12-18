import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a5fbxdbxs.css';
import '../../css/e/ey3mx9jwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a5fbxdbxs"/><path class="ey3mx9jwa"/>`,
		"fallback": "pikaicons:laptop-contrast",
	});
}

export default Component;
