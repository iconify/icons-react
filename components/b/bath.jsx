import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d_0a_fn-u.css';
import '../../css/f/fl-a69bxy.css';
import '../../css/c/cy1x1h35w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d_0a_fn-u"/><path class="fl-a69bxy"/><path class="cy1x1h35w"/></g>`,
		"fallback": "kubai-line:bath",
	});
}

export default Component;
