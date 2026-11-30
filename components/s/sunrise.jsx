import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3af1abja.css';
import '../../css/c/czsnb3b_q.css';
import '../../css/q/qx2vv5b5v.css';
import '../../css/q/q9hr53b9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r3af1abja"/><path class="czsnb3b_q"/><path class="qx2vv5b5v"/><path class="q9hr53b9u"/></g>`,
		"fallback": "kubai-line:sunrise",
	});
}

export default Component;
