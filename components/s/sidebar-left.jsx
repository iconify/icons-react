import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/c/c-gmnvbvz.css';
import '../../css/p/pq9ugkbqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="c-gmnvbvz"/><path class="pq9ugkbqu"/></g>`,
		"fallback": "fmicon:sidebar-left",
	});
}

export default Component;
