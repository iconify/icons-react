import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vvf0lwk9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vvf0lwk9c"/>`,
		"fallback": "qingicon:char-circle-number-angular-1",
	});
}

export default Component;
