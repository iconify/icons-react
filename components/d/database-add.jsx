import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cbqkb-a.css';
import '../../css/n/nptxpg4be.css';
import '../../css/z/zz_wo_lnj.css';
import '../../css/f/fnvguz9wg.css';
import '../../css/b/bpdk1ibgf.css';
import '../../css/j/j4o85uo4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w2cbqkb-a"/><path class="nptxpg4be"/><path class="zz_wo_lnj"/><path class="fnvguz9wg"/><path class="bpdk1ibgf"/><path class="j4o85uo4p"/></g>`,
		"fallback": "biskit:database-add",
	});
}

export default Component;
