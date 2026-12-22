import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wih_otb4b.css';
import '../../css/d/d3tu9rnfx.css';
import '../../css/p/p_taxul_l.css';
import '../../css/c/ca1ie8b_z.css';
import '../../css/l/l__h3obhd.css';
import '../../css/f/fq_kadbyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wih_otb4b"/><path class="d3tu9rnfx"/><path class="p_taxul_l"/><path class="ca1ie8b_z"/><path class="l__h3obhd"/><path class="fq_kadbyq"/></g>`,
		"fallback": "matita:move-3d",
	});
}

export default Component;
