import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/c/c23fz3b3l.css';
import '../../css/s/sj5b5raqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="c23fz3b3l"/><path class="sj5b5raqp"/></g>`,
		"fallback": "codex:inspect",
	});
}

export default Component;
