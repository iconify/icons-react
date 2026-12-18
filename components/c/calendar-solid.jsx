import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a2hvw8bww.css';
import '../../css/j/jf1b3u1-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a2hvw8bww"/><path class="jf1b3u1-e"/>`,
		"fallback": "pikaicons:calendar-solid",
	});
}

export default Component;
