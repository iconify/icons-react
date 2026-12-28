import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lm7ezgblj.css';
import '../../css/c/c_v7fhina.css';
import '../../css/h/hucmubc8u.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lm7ezgblj"/><path class="c_v7fhina"/><path class="hucmubc8u"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:stamp-ai",
	});
}

export default Component;
