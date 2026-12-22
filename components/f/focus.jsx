import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jq7f7by5x.css';
import '../../css/c/cw862bc_z.css';
import '../../css/w/w1o6p2bdx.css';
import '../../css/k/k_6hmqbwp.css';
import '../../css/j/j8bhcbcqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jq7f7by5x"/><path class="cw862bc_z"/><path class="w1o6p2bdx"/><path class="k_6hmqbwp"/><path class="j8bhcbcqs"/></g>`,
		"fallback": "matita:focus",
	});
}

export default Component;
