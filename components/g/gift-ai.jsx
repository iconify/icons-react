import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hijpb5cod.css';
import '../../css/j/jmy99lb5y.css';
import '../../css/b/bxr2h2bnz.css';
import '../../css/m/mm2k92jdj.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hijpb5cod"/><path class="jmy99lb5y"/><path class="bxr2h2bnz"/><path class="mm2k92jdj"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:gift-ai",
	});
}

export default Component;
