import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bzl0z6oct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bzl0z6oct"/>`,
		"fallback": "iconaut:kubernetes-solid",
	});
}

export default Component;
