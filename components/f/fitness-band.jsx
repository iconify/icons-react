import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c8wy1vo1b.css';
import '../../css/m/mm01qab1u.css';
import '../../css/q/qxafm5b4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c8wy1vo1b"/><path class="mm01qab1u"/><path class="qxafm5b4e"/></g>`,
		"fallback": "kubai-line:fitness-band",
	});
}

export default Component;
