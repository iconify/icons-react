import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0ylfxpfu.css';
import '../../css/e/eqn5eqbat.css';
import '../../css/k/kjzzrobzu.css';
import '../../css/z/z48u92bbh.css';
import '../../css/b/bh1s7_bsz.css';
import '../../css/n/np8ecdcqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u0ylfxpfu"/><path class="eqn5eqbat"/><path class="kjzzrobzu"/><path class="z48u92bbh"/><path class="bh1s7_bsz"/><path class="np8ecdcqj"/></g>`,
		"fallback": "fmicon:hierarchy-square-2-broken",
	});
}

export default Component;
