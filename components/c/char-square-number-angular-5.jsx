import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f8i40cb-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f8i40cb-h"/>`,
		"fallback": "qingicon:char-square-number-angular-5",
	});
}

export default Component;
