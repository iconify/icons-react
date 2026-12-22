import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s0y3xlkel.css';
import '../../css/v/vjfa-m1ik.css';
import '../../css/i/iisqrebja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="s0y3xlkel"/><path class="vjfa-m1ik"/><path class="iisqrebja"/></g>`,
		"fallback": "matita:folder-pen",
	});
}

export default Component;
