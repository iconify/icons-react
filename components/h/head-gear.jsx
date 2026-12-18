import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_vrdeb4a.css';
import '../../css/k/kpjt0oh_b.css';
import '../../css/g/g_ia0-qvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m_vrdeb4a"/><path class="kpjt0oh_b"/><circle class="g_ia0-qvg"/></g>`,
		"fallback": "nodo:head-gear",
	});
}

export default Component;
