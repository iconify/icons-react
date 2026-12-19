import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hfu686brf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hfu686brf"/>`,
		"fallback": "qingicon:char-number-angular-2",
	});
}

export default Component;
