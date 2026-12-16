import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt15z0b_w.css';
import '../../css/e/ev461vzij.css';
import '../../css/a/atzly-bhe.css';
import '../../css/b/bh5enqlta.css';
import '../../css/t/tjc8ubc2b.css';
import '../../css/k/kay18mbsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dt15z0b_w wm-k"/><path class="ev461vzij wm-k"/><path class="atzly-bhe wm-k"/><path class="bh5enqlta wm-k"/><path class="tjc8ubc2b wm-k"/><path class="kay18mbsi wm-s"/>`,
		"fallback": "withicons-bauhaus:mosque",
	});
}

export default Component;
