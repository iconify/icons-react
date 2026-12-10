import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xq_fx23tf.css';
import '../../css/b/bkasd4b7e.css';
import '../../css/b/bbyxc5b7d.css';
import '../../css/d/dtnuu-duu.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="xq_fx23tf"/><path class="bkasd4b7e"/><path class="bbyxc5b7d"/><path class="dtnuu-duu"/></g>`,
		"fallback": "flag:vc-4x3",
	});
}

export default Component;
