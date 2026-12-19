import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/abqvm3snb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="abqvm3snb"/>`,
		"fallback": "qingicon:attachment",
	});
}

export default Component;
