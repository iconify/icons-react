import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o1d4x5bfu.css';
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
		"content": `<g class="hntgybcog"><path pathLength="100" class="o1d4x5bfu"/><path class="tb_k7aqfg"/><path class="thdvuq_bc"/></g>`,
		"fallback": "fmicon:database-broken",
	});
}

export default Component;
