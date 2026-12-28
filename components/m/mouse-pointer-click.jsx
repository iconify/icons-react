import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l-dv7qwoa.css';
import '../../css/o/okdg_t3zw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l-dv7qwoa"/><path class="okdg_t3zw"/></g>`,
		"fallback": "kubai-line:mouse-pointer-click",
	});
}

export default Component;
