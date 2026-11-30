import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p3-lj9obb.css';
import '../../css/u/u17z7jb1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p3-lj9obb"/><path class="u17z7jb1m"/></g>`,
		"fallback": "kubai-line:package",
	});
}

export default Component;
