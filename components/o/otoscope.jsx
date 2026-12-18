import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z__xrfqje.css';
import '../../css/p/pl_00gbkw.css';
import '../../css/j/j9gkwvc4m.css';
import '../../css/k/kzn--ub0n.css';
import '../../css/c/cdg_uf01v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z__xrfqje"/><path class="pl_00gbkw"/><rect class="j9gkwvc4m"/><path class="kzn--ub0n"/><rect class="cdg_uf01v"/></g>`,
		"fallback": "nodo:otoscope",
	});
}

export default Component;
