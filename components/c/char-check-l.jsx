import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/leh3q6vtt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="leh3q6vtt"/>`,
		"fallback": "qingicon:char-check-l",
	});
}

export default Component;
