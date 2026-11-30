import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j2v5kkh8l.css';
import '../../css/a/a_m1xnb9b.css';
import '../../css/k/k0wi-fljw.css';
import '../../css/h/h5q0cjbhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j2v5kkh8l"/><path class="a_m1xnb9b"/><path class="k0wi-fljw"/><path class="h5q0cjbhx"/></g>`,
		"fallback": "kubai-line:phone-vibrate",
	});
}

export default Component;
