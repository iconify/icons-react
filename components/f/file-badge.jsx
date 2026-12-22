import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/dxcgbabnf.css';
import '../../css/v/vlmrfzn2q.css';
import '../../css/i/ip02hhn4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="dxcgbabnf"/><path class="vlmrfzn2q"/><path class="ip02hhn4t"/></g>`,
		"fallback": "matita:file-badge",
	});
}

export default Component;
