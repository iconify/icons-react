import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zu_6qmb6g.css';
import '../../css/c/c0b3c8wim.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zu_6qmb6g"/><path class="c0b3c8wim"/>`,
		"fallback": "pikaicons:sun-contrast",
	});
}

export default Component;
