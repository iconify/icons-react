import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tlt_otbzs.css';
import '../../css/l/ld-q27bjs.css';
import '../../css/n/nol19vq4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tlt_otbzs"/><path class="ld-q27bjs"/><circle class="nol19vq4t"/></g>`,
		"fallback": "lucide:image-exclamation-point",
	});
}

export default Component;
