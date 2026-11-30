import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/botmwublb.css';
import '../../css/p/pnutywbrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="botmwublb"/><path class="pnutywbrq"/></g>`,
		"fallback": "kubai-line:thumbs-up",
	});
}

export default Component;
