import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m41yuib4f.css';
import '../../css/n/njl-ebcrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m41yuib4f"/><path class="njl-ebcrd"/></g>`,
		"fallback": "vadivam:square-arrow-down-left-enter",
	});
}

export default Component;
