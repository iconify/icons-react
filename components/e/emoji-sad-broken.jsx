import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/swhxccbhb.css';
import '../../css/z/zjus2qp1d.css';
import '../../css/y/ynlkj3b5n.css';
import '../../css/k/k6dxt1baa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="swhxccbhb"/><path class="zjus2qp1d"/><path class="ynlkj3b5n"/><path class="k6dxt1baa"/></g>`,
		"fallback": "fmicon:emoji-sad-broken",
	});
}

export default Component;
