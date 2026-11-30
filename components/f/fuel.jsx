import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qnsytubww.css';
import '../../css/n/na1u0vbvd.css';
import '../../css/m/mxg1uqzbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qnsytubww"/><path class="na1u0vbvd"/><path class="mxg1uqzbf"/></g>`,
		"fallback": "kubai-line:fuel",
	});
}

export default Component;
