import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xx9fnlbbz.css';
import '../../css/n/nhmoz-brr.css';
import '../../css/u/u04qutbto.css';
import '../../css/q/qpm55oe7v.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xx9fnlbbz"/><path class="nhmoz-brr"/><path class="u04qutbto"/><path class="qpm55oe7v"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:bug-ai",
	});
}

export default Component;
