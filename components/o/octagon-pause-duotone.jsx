import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lamssnihi.css';
import '../../css/z/zrux1pp9k.css';
import '../../css/e/e1pnikpwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lamssnihi"/><path class="zrux1pp9k"/><path class="e1pnikpwy"/><path class="lamssnihi"/></g>`,
		"fallback": "kineticons:octagon-pause-duotone",
	});
}

export default Component;
