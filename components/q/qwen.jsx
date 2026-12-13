import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/og3s_4t2x.css';
import '../../css/m/m2ie_nhnm.css';
import '../../css/b/b39f47ddf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="og3s_4t2x"/><path class="m2ie_nhnm"/><path class="b39f47ddf"/></g>`,
		"fallback": "iconaut:qwen",
	});
}

export default Component;
