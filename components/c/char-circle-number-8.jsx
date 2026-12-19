import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tuhw6tzxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tuhw6tzxn"/>`,
		"fallback": "qingicon:char-circle-number-8",
	});
}

export default Component;
