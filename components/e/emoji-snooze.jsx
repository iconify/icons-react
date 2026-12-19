import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ule3n6_7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ule3n6_7w"/>`,
		"fallback": "qingicon:emoji-snooze",
	});
}

export default Component;
