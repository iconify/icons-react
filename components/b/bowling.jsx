import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/y/yh6hr4bvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path class="yh6hr4bvd"/></g>`,
		"fallback": "kubai-line:bowling",
	});
}

export default Component;
