import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c-gmnvbvz.css';
import '../../css/p/pq9ugkbqu.css';
import '../../css/s/swhxccbhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c-gmnvbvz"/><path class="pq9ugkbqu"/><path class="swhxccbhb"/></g>`,
		"fallback": "fmicon:sidebar-left-broken",
	});
}

export default Component;
