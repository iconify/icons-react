import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j90jx6b6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j90jx6b6a"/>`,
		"fallback": "qingicon:sort-arrow-up-z-a",
	});
}

export default Component;
