import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ydkwaj3ko.css';
import '../../css/w/w1pydxqyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ydkwaj3ko"/><path class="w1pydxqyj"/></g>`,
		"fallback": "kineticons:egg-filled",
	});
}

export default Component;
