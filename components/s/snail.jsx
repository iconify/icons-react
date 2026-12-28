import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/clpkk8_rq.css';
import '../../css/i/icyrr3zjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="clpkk8_rq"/><path class="icyrr3zjt"/></g>`,
		"fallback": "vadivam:snail",
	});
}

export default Component;
