import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vyu94bcxn.css';
import '../../css/z/zx2_eugjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vyu94bcxn"/><circle class="zx2_eugjs"/></g>`,
		"fallback": "lucide:user-question-mark",
	});
}

export default Component;
