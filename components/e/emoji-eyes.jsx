import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rn5iie9lg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rn5iie9lg"/>`,
		"fallback": "qingicon:emoji-eyes",
	});
}

export default Component;
