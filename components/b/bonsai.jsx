import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s8p7xmbvn.css';
import '../../css/a/a4yvsd3cp.css';
import '../../css/p/phcbc8b-d.css';
import '../../css/j/j-y6g3l2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s8p7xmbvn"/><path class="a4yvsd3cp"/><rect class="phcbc8b-d"/><rect class="j-y6g3l2f"/></g>`,
		"fallback": "nodo:bonsai",
	});
}

export default Component;
