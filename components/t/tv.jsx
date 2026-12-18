import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xdlrvrb6c.css';
import '../../css/k/kl0dqfw8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xdlrvrb6c"/><path class="kl0dqfw8g"/></g>`,
		"fallback": "kubai-line:tv",
	});
}

export default Component;
