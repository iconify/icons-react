import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g8amycbzp.css';
import '../../css/r/r8cqib_gs.css';
import '../../css/b/bypftobkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="g8amycbzp"/><path class="r8cqib_gs"/><path class="bypftobkn"/></g>`,
		"fallback": "withicons-bauhaus:message-circle-warning",
	});
}

export default Component;
