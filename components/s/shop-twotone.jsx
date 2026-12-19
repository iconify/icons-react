import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q2i6xwf2h.css';
import '../../css/n/n9utpm9oa.css';
import '../../css/w/w7q-x-n7h.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/l3zw6qbqj.css';
import '../../css/e/eil9on8vo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q2i6xwf2h"/><path class="n9utpm9oa"/><path class="w7q-x-n7h"/><g class="n52mgrb1s"><path class="l3zw6qbqj"/><path class="eil9on8vo"/></g></g>`,
		"fallback": "fmicon:shop-twotone",
	});
}

export default Component;
