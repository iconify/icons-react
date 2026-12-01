import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pn5os8b4w.css';
import '../../css/i/i8vh80pri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pn5os8b4w secondary"/><path class="i8vh80pri primary"/></g>`,
		"fallback": "iconaut:columns-unbalanced-duotone",
	});
}

export default Component;
