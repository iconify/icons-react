import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kf87sgb0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kf87sgb0s"/>`,
		"fallback": "qingicon:emoji-big-mouth",
	});
}

export default Component;
