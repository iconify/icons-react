import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cbqkb-a.css';
import '../../css/e/eygptjpol.css';
import '../../css/z/zz_wo_lnj.css';
import '../../css/f/fnvguz9wg.css';
import '../../css/k/kuc17vibm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w2cbqkb-a"/><path class="eygptjpol"/><path class="zz_wo_lnj"/><path class="fnvguz9wg"/><path class="kuc17vibm"/></g>`,
		"fallback": "biskit:database-check",
	});
}

export default Component;
