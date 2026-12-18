import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fme8ezbcv.css';
import '../../css/d/d4k_w0c1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fme8ezbcv"/><path class="d4k_w0c1t"/><line x1="3.5" x2="9.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:autocorrect",
	});
}

export default Component;
