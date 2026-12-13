import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3vur3bfz.css';
import '../../css/w/wuuhh-dyo.css';
import '../../css/q/q6z3tabqm.css';
import '../../css/b/br-4w5bcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r3vur3bfz"/><path class="wuuhh-dyo"/><path class="q6z3tabqm"/><path class="br-4w5bcb"/></g>`,
		"fallback": "tabler:brand-kali-linux",
	});
}

export default Component;
