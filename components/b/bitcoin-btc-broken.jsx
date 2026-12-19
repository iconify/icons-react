import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fd0ro1lbp.css';
import '../../css/u/u1552jb4k.css';
import '../../css/h/hakxx_u5m.css';
import '../../css/d/d23qszj1k.css';
import '../../css/c/c5onclh2z.css';
import '../../css/a/aywutzbir.css';
import '../../css/a/aows4acas.css';
import '../../css/j/jyimfvbin.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fd0ro1lbp"/><path class="u1552jb4k"/><path class="hakxx_u5m"/><path class="d23qszj1k"/><path class="c5onclh2z"/><path class="aywutzbir"/><path class="aows4acas"/><path class="jyimfvbin"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:bitcoin-btc-broken",
	});
}

export default Component;
