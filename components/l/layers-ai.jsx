import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yr4v1zbnn.css';
import '../../css/k/k6vyaxbew.css';
import '../../css/v/vx95cdixa.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yr4v1zbnn"/><path class="k6vyaxbew"/><path class="vx95cdixa"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:layers-ai",
	});
}

export default Component;
