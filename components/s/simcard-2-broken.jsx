import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dkhdqlzby.css';
import '../../css/s/s2fy49jgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dkhdqlzby"/><path class="s2fy49jgq"/></g>`,
		"fallback": "fmicon:simcard-2-broken",
	});
}

export default Component;
