import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8s9z_5_k.css';
import '../../css/i/iyts3fg-w.css';
import '../../css/a/amikhwwwg.css';
import '../../css/i/i1lh0vo7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u8s9z_5_k"/><path class="iyts3fg-w"/><path class="amikhwwwg"/><path class="i1lh0vo7p"/></g>`,
		"fallback": "biskit:fridge",
	});
}

export default Component;
