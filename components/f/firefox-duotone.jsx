import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pszv1ebzl.css';
import '../../css/a/a7gzzmb4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pszv1ebzl secondary"/><path class="a7gzzmb4l primary"/></g>`,
		"fallback": "iconaut:firefox-duotone",
	});
}

export default Component;
