import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lr1lk9b4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lr1lk9b4i"/>`,
		"fallback": "qingicon:square-chevron-right-line",
	});
}

export default Component;
