import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kx8zws_hx.css';
import '../../css/d/djlkcqb0v.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kx8zws_hx"/><path class="djlkcqb0v"/>`,
		"fallback": "selfhst:komprise-dark",
	});
}

export default Component;
