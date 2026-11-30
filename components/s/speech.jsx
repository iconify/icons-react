import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l9w5xjbiz.css';
import '../../css/m/mo0fh6b_j.css';
import '../../css/h/hhxpg-rnp.css';
import '../../css/z/zqbniubub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l9w5xjbiz"/><path class="mo0fh6b_j"/><path class="hhxpg-rnp"/><path class="zqbniubub"/></g>`,
		"fallback": "kubai-line:speech",
	});
}

export default Component;
