import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xdk9_oksp.css';
import '../../css/q/qyco6pn8h.css';
import '../../css/j/jx-p3pbkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xdk9_oksp"/><path class="qyco6pn8h"/><path class="jx-p3pbkq"/></g>`,
		"fallback": "kubai-line:separator-horizontal",
	});
}

export default Component;
