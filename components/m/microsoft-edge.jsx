import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/akj5uya5i.css';
import '../../css/u/u8q6ddxze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="akj5uya5i"/><path class="u8q6ddxze"/></g>`,
		"fallback": "iconaut:microsoft-edge",
	});
}

export default Component;
