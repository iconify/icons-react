import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/f/fo33vcbya.css';
import '../../css/x/x308-glkq.css';
import '../../css/u/utiygdc3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="fo33vcbya"/><path class="x308-glkq"/><path class="utiygdc3q"/></g>`,
		"fallback": "kubai-line:cloud-rain",
	});
}

export default Component;
