import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j8njhabyg.css';
import '../../css/v/vr-5bobvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j8njhabyg"/><path class="vr-5bobvd"/></g>`,
		"fallback": "kineticons:highlighter",
	});
}

export default Component;
