import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bfbpabb-e.css';
import '../../css/j/j1xvqcb0d.css';
import '../../css/g/gxm998r1w.css';
import '../../css/u/ug7yqr2ot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bfbpabb-e"/><path class="j1xvqcb0d"/><path class="gxm998r1w"/><path class="ug7yqr2ot"/></g>`,
		"fallback": "biskit:container",
	});
}

export default Component;
