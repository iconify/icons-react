import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/iu3ouz8ll.css';
import '../../css/s/s3wkpebnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="iu3ouz8ll"/><path class="s3wkpebnd"/></g>`,
		"fallback": "fmicon:eos-eos",
	});
}

export default Component;
