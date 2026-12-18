import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w76keffup.css';
import '../../css/m/m_l3qlb4o.css';
import '../../css/j/j2scy2b4u.css';
import '../../css/w/wm_vr5gxr.css';
import '../../css/o/ot5houods.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="w76keffup"/><path class="m_l3qlb4o"/><circle class="j2scy2b4u"/><circle class="wm_vr5gxr"/><path class="ot5houods"/></g>`,
		"fallback": "nodo:cycling",
	});
}

export default Component;
