import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvgc87t_m.css';
import '../../css/q/qbiwwwb0b.css';
import '../../css/s/sz78c3b_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvgc87t_m"/><path class="qbiwwwb0b"/><path class="sz78c3b_t"/></g>`,
		"fallback": "kubai-line:user-star",
	});
}

export default Component;
