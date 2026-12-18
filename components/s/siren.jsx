import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z3h-f-dwr.css';
import '../../css/z/zrh0qisgt.css';
import '../../css/y/yyqrimbsy.css';
import '../../css/b/bbn2_0y3n.css';
import '../../css/n/n54ui0n9v.css';
import '../../css/o/ooo_t0buk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z3h-f-dwr"/><path class="zrh0qisgt"/><path class="yyqrimbsy"/><path class="bbn2_0y3n"/><path class="n54ui0n9v"/><path class="ooo_t0buk"/></g>`,
		"fallback": "biskit:siren",
	});
}

export default Component;
