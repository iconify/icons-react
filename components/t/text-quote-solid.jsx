import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n76l78b_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n76l78b_q"/>`,
		"fallback": "withicons:text-quote-solid",
	});
}

export default Component;
