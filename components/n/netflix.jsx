import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j15ygwb7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j15ygwb7c"/>`,
		"fallback": "cbi:netflix",
	});
}

export default Component;
