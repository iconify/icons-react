import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hts_uship.css';
import '../../css/c/cwvmddbru.css';
import '../../css/y/y1dyi-yzw.css';
import '../../css/u/u5mnrevfl.css';
import '../../css/h/hn_y4c5sc.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/z/zbcvvqbgs.css';
import '../../css/y/yxirdcc0z.css';
import '../../css/n/nmdbwgbnz.css';
import '../../css/w/wiy6bcmgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hts_uship"/><circle class="cwvmddbru"/><circle class="y1dyi-yzw"/><circle class="u5mnrevfl"/><circle class="hn_y4c5sc"/><circle class="k5cuun4bu"/><circle class="zbcvvqbgs"/><circle class="yxirdcc0z"/><circle class="nmdbwgbnz"/><circle class="wiy6bcmgs"/></g>`,
		"fallback": "nodo:matrix",
	});
}

export default Component;
