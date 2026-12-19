import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5i_edbcg.css';
import '../../css/q/qtta0ihky.css';
import '../../css/c/cku1zpbit.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j02c88bmm.css';
import '../../css/s/se686ucwl.css';
import '../../css/u/ulsx0hh5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i5i_edbcg"/><path class="qtta0ihky"/><path class="cku1zpbit"/><g class="n52mgrb1s"><path class="j02c88bmm"/><path class="se686ucwl"/><path class="ulsx0hh5k"/></g></g>`,
		"fallback": "fmicon:smallcaps-twotone",
	});
}

export default Component;
