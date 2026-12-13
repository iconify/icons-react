import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/ql2j-ebxj.css';
import '../../css/m/m66qwhbzk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ql2j-ebxj"/><circle class="m66qwhbzk"/></g>`,
		"fallback": "meteor-icons:timer",
	});
}

export default Component;
