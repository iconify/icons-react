import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ufioybbue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ufioybbue"/>`,
		"fallback": "qingicon:char-letter-s",
	});
}

export default Component;
