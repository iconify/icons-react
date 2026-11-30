import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zneabb2ux.css';
import '../../css/m/mmc95ebjb.css';
import '../../css/e/epqjfdcbv.css';
import '../../css/f/f3retgt9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zneabb2ux"/><path class="mmc95ebjb"/><path class="epqjfdcbv"/><path class="f3retgt9d"/></g>`,
		"fallback": "kubai-line:trailer",
	});
}

export default Component;
