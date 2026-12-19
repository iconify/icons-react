import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a24ysbbzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a24ysbbzb"/>`,
		"fallback": "qingicon:cloud-4",
	});
}

export default Component;
