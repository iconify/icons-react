import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/etcqe145b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="etcqe145b"/>`,
		"fallback": "withicons:arrow-big-left-solid",
	});
}

export default Component;
