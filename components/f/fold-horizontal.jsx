import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m9dgfdckx.css';
import '../../css/i/ij8duubnl.css';
import '../../css/v/vnk48hs6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m9dgfdckx"/><path class="ij8duubnl"/><path class="vnk48hs6l"/></g>`,
		"fallback": "kubai-line:fold-horizontal",
	});
}

export default Component;
