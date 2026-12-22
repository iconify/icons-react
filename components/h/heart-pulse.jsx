import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/ds8o9fb_t.css';
import '../../css/u/urwzq7pqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ds8o9fb_t"/><path class="urwzq7pqg"/></g>`,
		"fallback": "kubai-line:heart-pulse",
	});
}

export default Component;
