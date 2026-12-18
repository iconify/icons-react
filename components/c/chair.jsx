import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ehs_l2b2i.css';
import '../../css/w/wt7799b2c.css';
import '../../css/z/zvwj1nbbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ehs_l2b2i"/><path class="wt7799b2c"/><path class="zvwj1nbbq"/></g>`,
		"fallback": "kubai-line:chair",
	});
}

export default Component;
