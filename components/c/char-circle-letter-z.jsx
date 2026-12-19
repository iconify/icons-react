import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/axbaw0b9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="axbaw0b9t"/>`,
		"fallback": "qingicon:char-circle-letter-z",
	});
}

export default Component;
