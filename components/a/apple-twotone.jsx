import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lczggfbqd.css';
import '../../css/s/s16qoib6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="lczggfbqd"/><path class="s16qoib6d"/></g>`,
		"fallback": "fmicon:apple-twotone",
	});
}

export default Component;
