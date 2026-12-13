import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/amg2jwboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="amg2jwboj"/>`,
		"fallback": "cbi:ikea-myggbett",
	});
}

export default Component;
