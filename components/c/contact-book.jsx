import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho3qmv7w.css';
import '../../css/y/y5x9z1bjh.css';
import '../../css/e/efqsgcbdy.css';
import '../../css/r/rgoa9lbkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tho3qmv7w"/><path class="y5x9z1bjh"/><path class="efqsgcbdy"/><path class="rgoa9lbkn"/></g>`,
		"fallback": "kubai-line:contact-book",
	});
}

export default Component;
