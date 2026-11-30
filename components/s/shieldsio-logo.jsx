import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-7dmnbqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-7dmnbqx"/>`,
		"fallback": "kineticons:shieldsio-logo",
	});
}

export default Component;
