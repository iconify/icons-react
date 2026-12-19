import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/umi51z3-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="umi51z3-q"/>`,
		"fallback": "qingicon:loader-9",
	});
}

export default Component;
