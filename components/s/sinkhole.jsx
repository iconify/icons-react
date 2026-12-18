import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aomjp3boc.css';
import '../../css/z/zjwfu0cth.css';
import '../../css/o/o9g0t8b_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aomjp3boc"/><path class="zjwfu0cth"/><path class="o9g0t8b_g"/></g>`,
		"fallback": "nodo:sinkhole",
	});
}

export default Component;
