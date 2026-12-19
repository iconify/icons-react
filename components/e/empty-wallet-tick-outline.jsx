import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zn8_oj19i.css';
import '../../css/t/tum2p_lsl.css';
import '../../css/s/saga-gbhu.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/r/rbc8ghblj.css';
import '../../css/l/lbugvmbja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zn8_oj19i"/><path class="tum2p_lsl"/><path class="saga-gbhu"/><path class="o0_jbabtw"/><path class="rbc8ghblj"/><path class="lbugvmbja"/></g>`,
		"fallback": "fmicon:empty-wallet-tick-outline",
	});
}

export default Component;
