import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w3u4y1x7r.css';
import '../../css/o/ogrrgyb2o.css';
import '../../css/r/rsbnqvb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w3u4y1x7r"/><path class="ogrrgyb2o"/><path class="rsbnqvb6l"/></g>`,
		"fallback": "fmicon:edit-outline",
	});
}

export default Component;
