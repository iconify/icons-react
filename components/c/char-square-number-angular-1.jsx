import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o4q8dab6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o4q8dab6u"/>`,
		"fallback": "qingicon:char-square-number-angular-1",
	});
}

export default Component;
