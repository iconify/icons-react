import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ctl-hib4p.css';
import '../../css/h/hfqcspf5b.css';
import '../../css/l/lp2_c4b-n.css';
import '../../css/b/br-xjqb5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ctl-hib4p"/><rect class="hfqcspf5b"/><rect class="lp2_c4b-n"/><path class="br-xjqb5z"/></g>`,
		"fallback": "nodo:memory-leak",
	});
}

export default Component;
