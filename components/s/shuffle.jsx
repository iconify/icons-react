import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i2v7_zogq.css';
import '../../css/h/hmjg_vbjw.css';
import '../../css/p/ph0_3zbur.css';
import '../../css/m/mzwmaob_b.css';
import '../../css/o/onim4wb_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i2v7_zogq"/><path class="hmjg_vbjw"/><path class="ph0_3zbur"/><path class="mzwmaob_b"/><path class="onim4wb_b"/></g>`,
		"fallback": "biskit:shuffle",
	});
}

export default Component;
