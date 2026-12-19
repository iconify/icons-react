import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kl5e7rb_l.css';
import '../../css/y/yyssh4sqr.css';
import '../../css/u/u7369t3fq.css';
import '../../css/a/alflzqbpx.css';
import '../../css/p/pse8ujbsu.css';
import '../../css/k/kcgjkk2mn.css';
import '../../css/y/y47789ukc.css';
import '../../css/g/gc_u5ix_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kl5e7rb_l"/><path class="yyssh4sqr"/><path class="u7369t3fq"/><path class="alflzqbpx"/><path class="pse8ujbsu"/><path class="kcgjkk2mn"/><path class="y47789ukc"/><path class="gc_u5ix_i"/></g>`,
		"fallback": "fmicon:music-filter-outline",
	});
}

export default Component;
