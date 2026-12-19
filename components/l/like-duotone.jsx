import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z5wvwhbzp.css';
import '../../css/n/nmj0l5b7i.css';
import '../../css/n/non_rcc2v.css';
import '../../css/f/fjy8ivb-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z5wvwhbzp"/><path class="nmj0l5b7i"/></g><path class="non_rcc2v"/><path class="fjy8ivb-i"/></g>`,
		"fallback": "fmicon:like-duotone",
	});
}

export default Component;
