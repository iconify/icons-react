import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sby0e-b3a.css';
import '../../css/c/c3qa5ubae.css';
import '../../css/h/hxfudobvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sby0e-b3a"/><path class="c3qa5ubae"/><path class="hxfudobvl"/></g>`,
		"fallback": "kubai-line:shield-lock",
	});
}

export default Component;
