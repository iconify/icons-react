import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qqy01xw6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qqy01xw6q"/>`,
		"fallback": "qingicon:char-circle-number-angular-7",
	});
}

export default Component;
