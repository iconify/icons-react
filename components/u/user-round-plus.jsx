import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l4evc2szp.css';
import '../../css/r/rzcskettu.css';
import '../../css/a/aeu09wbhw.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l4evc2szp"/><path class="rzcskettu"/><path class="aeu09wbhw"/><path class="yr5z-vu-e"/></g>`,
		"fallback": "kubai-line:user-round-plus",
	});
}

export default Component;
