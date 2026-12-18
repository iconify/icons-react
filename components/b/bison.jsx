import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ghu0zqbgj.css';
import '../../css/k/kbp5-77hm.css';
import '../../css/j/j_ww7_b1e.css';
import '../../css/g/gtc4iceqv.css';
import '../../css/o/o0nrzsbzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ghu0zqbgj"/><path class="kbp5-77hm"/><circle class="j_ww7_b1e"/><circle class="gtc4iceqv"/><path class="o0nrzsbzi"/></g>`,
		"fallback": "nodo:bison",
	});
}

export default Component;
