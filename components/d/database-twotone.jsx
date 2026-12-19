import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bzrge2b_b.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tb_k7aqfg.css';
import '../../css/t/thdvuq_bc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bzrge2b_b"/><g class="n52mgrb1s"><path class="tb_k7aqfg"/><path class="thdvuq_bc"/></g></g>`,
		"fallback": "fmicon:database-twotone",
	});
}

export default Component;
