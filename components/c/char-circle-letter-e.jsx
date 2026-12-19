import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dfuzjhbfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dfuzjhbfu"/>`,
		"fallback": "qingicon:char-circle-letter-e",
	});
}

export default Component;
