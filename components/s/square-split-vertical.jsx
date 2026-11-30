import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wn7nf8ols.css';
import '../../css/w/wbnn9mb0a.css';
import '../../css/h/hw_sn9wmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wn7nf8ols"/><path class="wbnn9mb0a"/><path class="hw_sn9wmj"/></g>`,
		"fallback": "kubai-line:square-split-vertical",
	});
}

export default Component;
