import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6ytlsbvf.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hqdxi7b2j.css';
import '../../css/l/ldk11jbdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v6ytlsbvf"/><g class="n52mgrb1s"><path class="hqdxi7b2j"/><path class="ldk11jbdi"/></g></g>`,
		"fallback": "fmicon:simcard-3-twotone",
	});
}

export default Component;
