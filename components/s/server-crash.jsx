import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nxcb7rblt.css';
import '../../css/d/duznpxbbn.css';
import '../../css/f/fiiw7wbkh.css';
import '../../css/t/t7189n4lq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="nxcb7rblt"/><path class="duznpxbbn"/><path class="fiiw7wbkh"/><path class="t7189n4lq"/></g>`,
		"fallback": "matita:server-crash",
	});
}

export default Component;
