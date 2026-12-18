import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g6hccsbzf.css';
import '../../css/k/k1_frob-j.css';
import '../../css/p/pif2xe2lu.css';
import '../../css/q/q56gnjbes.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g6hccsbzf"/><path class="k1_frob-j"/><path class="pif2xe2lu"/><path class="q56gnjbes"/></g>`,
		"fallback": "nodo:recycle",
	});
}

export default Component;
