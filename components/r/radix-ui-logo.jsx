import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-euh_b9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-euh_b9c"/>`,
		"fallback": "kineticons:radix-ui-logo",
	});
}

export default Component;
