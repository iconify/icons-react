import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hajpv7bbh.css';
import '../../css/r/r3oycle7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hajpv7bbh"/><path class="r3oycle7h"/></g>`,
		"fallback": "kubai-line:settings",
	});
}

export default Component;
