import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_vrdeb4a.css';
import '../../css/s/swg9obcov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m_vrdeb4a"/><circle class="swg9obcov"/><line x1="12.75" x2="14.75" y1="11.75" y2="13.75"/></g>`,
		"fallback": "nodo:head-search",
	});
}

export default Component;
