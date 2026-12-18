import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jryxoxjxa.css';
import '../../css/x/xxnq65bxe.css';
import '../../css/i/ic-w88i_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jryxoxjxa"/><path class="xxnq65bxe"/><path class="ic-w88i_d"/></g>`,
		"fallback": "kubai-line:ferris-wheel",
	});
}

export default Component;
