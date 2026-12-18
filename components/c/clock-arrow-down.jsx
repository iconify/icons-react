import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yuzcxhb1p.css';
import '../../css/v/vtljtablb.css';
import '../../css/s/s45gizz2c.css';
import '../../css/l/l7cgbfbqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yuzcxhb1p"/><path class="vtljtablb"/><path class="s45gizz2c"/><path class="l7cgbfbqd"/></g>`,
		"fallback": "kubai-line:clock-arrow-down",
	});
}

export default Component;
