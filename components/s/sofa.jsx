import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fpex3siww.css';
import '../../css/p/ptxggobka.css';
import '../../css/h/hkc3bkyiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fpex3siww"/><path class="ptxggobka"/><path class="hkc3bkyiu"/></g>`,
		"fallback": "kubai-line:sofa",
	});
}

export default Component;
