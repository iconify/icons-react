import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ypmw-9byb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ypmw-9byb"/>`,
		"fallback": "kineticons:miro-logo-filled",
	});
}

export default Component;
