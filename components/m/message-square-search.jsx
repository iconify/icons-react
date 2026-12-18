import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pr52f_b5y.css';
import '../../css/m/mq22y7b2y.css';
import '../../css/z/zhisadloh.css';
import '../../css/t/twp1s7nwg.css';
import '../../css/j/jl0hhqbwi.css';
import '../../css/a/aw5lmhdjt.css';
import '../../css/j/jsugmn51p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="pr52f_b5y"><path class="mq22y7b2y"/><path class="zhisadloh"/><path class="twp1s7nwg"/><path class="jl0hhqbwi"/><path class="aw5lmhdjt"/><path class="jsugmn51p"/></g>`,
		"fallback": "biskit:message-square-search",
	});
}

export default Component;
