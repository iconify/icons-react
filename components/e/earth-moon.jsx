import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h-br2bb-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h-br2bb-b"/>`,
		"fallback": "qingicon:earth-moon",
	});
}

export default Component;
