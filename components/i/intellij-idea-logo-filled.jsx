import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mj-082bcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mj-082bcr"/>`,
		"fallback": "kineticons:intellij-idea-logo-filled",
	});
}

export default Component;
