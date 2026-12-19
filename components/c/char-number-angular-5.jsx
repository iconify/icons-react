import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/twlx66zhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="twlx66zhy"/>`,
		"fallback": "qingicon:char-number-angular-5",
	});
}

export default Component;
