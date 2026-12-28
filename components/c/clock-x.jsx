import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gf6w4dbgc.css';
import '../../css/l/lamw7dbgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gf6w4dbgc"/><path class="lamw7dbgg"/></g>`,
		"fallback": "vadivam:clock-x",
	});
}

export default Component;
