import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k960nkfyr.css';
import '../../css/j/j26kxsbck.css';
import '../../css/u/u5sprub7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="k960nkfyr"/><path class="j26kxsbck"/><path class="u5sprub7r"/></g>`,
		"fallback": "matita:file-image",
	});
}

export default Component;
