import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_vr7bc7b.css';
import '../../css/g/g4akztbok.css';
import '../../css/k/kafztim6a.css';
import '../../css/x/xrs9j4_pf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="m_vr7bc7b"/><rect class="g4akztbok"/><rect class="kafztim6a"/><line x1="10.5" x2="21" y1="5.5" y2="5.5"/><path class="xrs9j4_pf"/></g>`,
		"fallback": "nodo:view-list-check",
	});
}

export default Component;
