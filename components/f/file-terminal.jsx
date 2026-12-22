import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bn4g8ibtm.css';
import '../../css/b/blla-kmuz.css';
import '../../css/j/jjjjv2bnc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="bn4g8ibtm"/><path class="blla-kmuz"/><path class="jjjjv2bnc"/></g>`,
		"fallback": "matita:file-terminal",
	});
}

export default Component;
