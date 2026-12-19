import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o21p_jglu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o21p_jglu"/>`,
		"fallback": "qingicon:message-square-arrow-down",
	});
}

export default Component;
