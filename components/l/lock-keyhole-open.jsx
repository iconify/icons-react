import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d31fh6bvr.css';
import '../../css/t/thibl6o-l.css';
import '../../css/b/bc3xhsfvv.css';
import '../../css/y/yofvkxtus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d31fh6bvr"/><path class="thibl6o-l"/><path class="bc3xhsfvv"/><path class="yofvkxtus"/></g>`,
		"fallback": "kubai-line:lock-keyhole-open",
	});
}

export default Component;
