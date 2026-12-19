import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wo84dubrl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wo84dubrl"/>`,
		"fallback": "qingicon:char-number-angular-7",
	});
}

export default Component;
