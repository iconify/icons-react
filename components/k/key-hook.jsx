import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtay72bae.css';
import '../../css/w/wsr4oebbo.css';
import '../../css/n/n72rw4b2e.css';
import '../../css/v/vme-v-b9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jtay72bae"/><path class="wsr4oebbo"/><line x1="12" x2="12" y1="6.5" y2="8"/><circle class="n72rw4b2e"/><path class="vme-v-b9x"/></g>`,
		"fallback": "nodo:key-hook",
	});
}

export default Component;
