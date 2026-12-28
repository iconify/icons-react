import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wd0yy1rcj.css';
import '../../css/k/k6qxb4j1t.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wd0yy1rcj"/><path class="k6qxb4j1t"/>`,
		"fallback": "flag:fm-1x1",
	});
}

export default Component;
