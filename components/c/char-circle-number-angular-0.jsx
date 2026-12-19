import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akcnkeb9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akcnkeb9w"/>`,
		"fallback": "qingicon:char-circle-number-angular-0",
	});
}

export default Component;
