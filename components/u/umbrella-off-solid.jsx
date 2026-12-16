import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/s/s3mn7kbbk.css';
import '../../css/b/bdz3o4h9f.css';
import '../../css/a/aalr8-b6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="s3mn7kbbk"/><path class="bdz3o4h9f wm-a"/><path class="aalr8-b6s wm-s"/></g>`,
		"fallback": "withicons:umbrella-off-solid",
	});
}

export default Component;
