import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tr7qldk4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tr7qldk4n"/>`,
		"fallback": "qingicon:5-circles-network",
	});
}

export default Component;
