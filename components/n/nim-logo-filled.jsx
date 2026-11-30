import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lrc-po0ln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lrc-po0ln"/>`,
		"fallback": "kineticons:nim-logo-filled",
	});
}

export default Component;
