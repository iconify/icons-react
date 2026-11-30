import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ed2sppb5s.css';
import '../../css/t/tjpkesxog.css';
import '../../css/m/m2vjesbgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ed2sppb5s"/><path class="tjpkesxog"/><path class="m2vjesbgf"/></g>`,
		"fallback": "kubai-line:unlink",
	});
}

export default Component;
