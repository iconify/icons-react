import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bw9jujbgh.css';
import '../../css/x/xn8qlgbfs.css';
import '../../css/q/qz7ix6b1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bw9jujbgh wm-k"/><path class="wm-k xn8qlgbfs"/><path class="qz7ix6b1n wm-a"/></g>`,
		"fallback": "withicons:kayak-sketch",
	});
}

export default Component;
