import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sjqc263lc.css';
import '../../css/i/irciog2cm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sjqc263lc"/><path class="irciog2cm"/></g>`,
		"fallback": "nodo:amphitheater",
	});
}

export default Component;
