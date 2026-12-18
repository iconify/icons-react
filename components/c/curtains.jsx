import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m7r8ebbdl.css';
import '../../css/x/xtp3vwb-z.css';
import '../../css/s/smfbo9ofx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m7r8ebbdl"/><path class="xtp3vwb-z"/><path class="smfbo9ofx"/></g>`,
		"fallback": "kubai-line:curtains",
	});
}

export default Component;
