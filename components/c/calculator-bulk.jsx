import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g8ezxubef.css';
import '../../css/d/dp031h7ww.css';
import '../../css/k/kdat5-s2e.css';
import '../../css/p/piaxwjbeo.css';
import '../../css/t/tngomhbec.css';
import '../../css/g/g8zl-hb2i.css';
import '../../css/v/vz46bnbmq.css';
import '../../css/c/c3evmccfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g8ezxubef"/><path class="dp031h7ww"/><path class="kdat5-s2e"/><path class="piaxwjbeo"/><path class="tngomhbec"/><path class="g8zl-hb2i"/><path class="vz46bnbmq"/><path class="c3evmccfq"/></g>`,
		"fallback": "fmicon:calculator-bulk",
	});
}

export default Component;
