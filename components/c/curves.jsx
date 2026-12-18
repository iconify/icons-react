import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/w/w-rkbq44h.css';
import '../../css/j/jy12r4bvr.css';
import '../../css/c/cmpvplz2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="w-rkbq44h"/><circle class="jy12r4bvr"/><circle class="cmpvplz2t"/></g>`,
		"fallback": "nodo:curves",
	});
}

export default Component;
