import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g0vgbcced.css';
import '../../css/k/k5fvm-bcl.css';
import '../../css/t/tu3ag9n9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g0vgbcced"/><path class="k5fvm-bcl"/><path class="tu3ag9n9n"/></g>`,
		"fallback": "kubai-line:vault",
	});
}

export default Component;
