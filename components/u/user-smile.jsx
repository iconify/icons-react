import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tktlcxb0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tktlcxb0b"/>`,
		"fallback": "qingicon:user-smile",
	});
}

export default Component;
