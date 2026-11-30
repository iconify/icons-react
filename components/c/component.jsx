import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gcx9hib3l.css';
import '../../css/a/adcgmyw_h.css';
import '../../css/a/aurm8vmih.css';
import '../../css/z/zrcwen1jo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gcx9hib3l"/><path class="adcgmyw_h"/><path class="aurm8vmih"/><path class="zrcwen1jo"/></g>`,
		"fallback": "kubai-line:component",
	});
}

export default Component;
