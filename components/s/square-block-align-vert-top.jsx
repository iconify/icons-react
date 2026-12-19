import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l89svmbqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l89svmbqb"/>`,
		"fallback": "qingicon:square-block-align-vert-top",
	});
}

export default Component;
