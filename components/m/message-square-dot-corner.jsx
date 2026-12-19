import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pdxq6uqua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pdxq6uqua"/>`,
		"fallback": "qingicon:message-square-dot-corner",
	});
}

export default Component;
