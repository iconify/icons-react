import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/dt1m-rtcn.css';
import '../../css/c/c6a944bqx.css';
import '../../css/c/c6tq-9bsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="dt1m-rtcn"/><path class="c6a944bqx"/><path class="c6tq-9bsc"/></g>`,
		"fallback": "withicons-bauhaus:move-diagonal",
	});
}

export default Component;
