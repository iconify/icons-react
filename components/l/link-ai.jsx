import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xb0f4wq9e.css';
import '../../css/i/ieyq_dy7m.css';
import '../../css/b/bz18qib4u.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xb0f4wq9e"/><path class="ieyq_dy7m"/><path class="bz18qib4u"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:link-ai",
	});
}

export default Component;
