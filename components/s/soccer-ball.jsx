import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9cn84zpn.css';
import '../../css/w/wv9_icb7d.css';
import '../../css/a/a36-h9b0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n9cn84zpn"/><path class="wv9_icb7d"/><path class="a36-h9b0u"/></g>`,
		"fallback": "kubai-line:soccer-ball",
	});
}

export default Component;
