import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jpm541wnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jpm541wnq"/>`,
		"fallback": "kineticons:red-hat-open-shift-logo-filled",
	});
}

export default Component;
