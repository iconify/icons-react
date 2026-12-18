import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ldch_rb3e.css';
import '../../css/n/ngshhsxmq.css';
import '../../css/m/m_wo7rbeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ldch_rb3e"/><circle class="ngshhsxmq"/><line x1="4" x2="20" y1="5.5" y2="5.5"/><path class="m_wo7rbeo"/></g>`,
		"fallback": "nodo:money-transfer",
	});
}

export default Component;
