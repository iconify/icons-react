import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jw2nqibcu.css';
import '../../css/m/m_i7-ylfm.css';
import '../../css/c/cx7jtgo_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jw2nqibcu"/><path class="m_i7-ylfm"/><path class="cx7jtgo_u"/></g>`,
		"fallback": "kubai-line:hand-tap",
	});
}

export default Component;
