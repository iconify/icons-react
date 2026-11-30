import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ogts9i2ef.css';
import '../../css/k/ku_choobn.css';
import '../../css/q/q7wwxcb1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ogts9i2ef"/><path class="ku_choobn"/><path class="q7wwxcb1o"/></g>`,
		"fallback": "kubai-line:phone-call",
	});
}

export default Component;
