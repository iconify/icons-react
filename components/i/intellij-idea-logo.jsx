import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mxyl3ucyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mxyl3ucyr"/>`,
		"fallback": "kineticons:intellij-idea-logo",
	});
}

export default Component;
