import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rejvsxb3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rejvsxb3c"/>`,
		"fallback": "qingicon:chevron-wide-right-xs",
	});
}

export default Component;
