import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dm3kwubce.css';
import '../../css/z/z7ppxbj5g.css';
import '../../css/d/dy7slebuk.css';
import '../../css/g/gzm8irbyo.css';
import '../../css/n/nlkyt1l9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="dm3kwubce"/><path class="wm-k z7ppxbj5g"/><path class="dy7slebuk wm-s"/><path class="gzm8irbyo wm-k"/><path class="nlkyt1l9x wm-s"/></g>`,
		"fallback": "withicons:user-round-plus-sketch",
	});
}

export default Component;
