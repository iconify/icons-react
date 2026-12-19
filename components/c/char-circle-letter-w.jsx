import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/abk9z7bsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="abk9z7bsx"/>`,
		"fallback": "qingicon:char-circle-letter-w",
	});
}

export default Component;
