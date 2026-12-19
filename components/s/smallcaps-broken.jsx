import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kvhx-eppb.css';
import '../../css/u/u-3vz5hso.css';
import '../../css/w/wguwo3bzm.css';
import '../../css/c/cku1zpbit.css';
import '../../css/c/cip-g6e6o.css';
import '../../css/s/se686ucwl.css';
import '../../css/a/al1oztbsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kvhx-eppb"/><path class="u-3vz5hso"/><path class="wguwo3bzm"/><path class="cku1zpbit"/><path class="cip-g6e6o"/><path class="se686ucwl"/><path class="al1oztbsu"/></g>`,
		"fallback": "fmicon:smallcaps-broken",
	});
}

export default Component;
