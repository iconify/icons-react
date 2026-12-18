import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvgc87t_m.css';
import '../../css/t/t34qkjb_s.css';
import '../../css/b/b1dd65a6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvgc87t_m"/><path class="t34qkjb_s"/><path class="b1dd65a6t"/></g>`,
		"fallback": "kubai-line:user-pen",
	});
}

export default Component;
