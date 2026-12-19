import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hvuk4w5ud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hvuk4w5ud"/>`,
		"fallback": "qingicon:circle-cross-line",
	});
}

export default Component;
