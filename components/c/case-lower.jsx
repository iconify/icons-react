import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qir-tmb2k.css';
import '../../css/a/ac39bswof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qir-tmb2k"/><path class="ac39bswof"/></g>`,
		"fallback": "kubai-line:case-lower",
	});
}

export default Component;
