import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zzi45ubjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zzi45ubjj"/>`,
		"fallback": "kineticons:medusa-logo",
	});
}

export default Component;
