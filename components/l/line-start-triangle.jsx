import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ae-va4dmi.css';
import '../../css/i/i-cz4acav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ae-va4dmi"/><path class="i-cz4acav"/></g>`,
		"fallback": "iconaut:line-start-triangle",
	});
}

export default Component;
