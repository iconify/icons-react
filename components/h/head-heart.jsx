import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_vrdeb4a.css';
import '../../css/b/b6lr1abgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m_vrdeb4a"/><path class="b6lr1abgt"/></g>`,
		"fallback": "nodo:head-heart",
	});
}

export default Component;
