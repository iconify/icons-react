import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvgc87t_m.css';
import '../../css/d/dh2so1j8h.css';
import '../../css/o/obuwvpbxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvgc87t_m"/><path class="dh2so1j8h"/><path class="obuwvpbxy"/></g>`,
		"fallback": "kubai-line:user-star",
	});
}

export default Component;
