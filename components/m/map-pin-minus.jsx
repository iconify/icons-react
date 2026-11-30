import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t42u7d7oi.css';
import '../../css/d/df3jekbck.css';
import '../../css/h/h-3eqtbix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t42u7d7oi"/><path class="df3jekbck"/><path class="h-3eqtbix"/></g>`,
		"fallback": "kubai-line:map-pin-minus",
	});
}

export default Component;
