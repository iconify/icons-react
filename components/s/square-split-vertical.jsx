import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xs60ndbfp.css';
import '../../css/v/vcinbgazm.css';
import '../../css/w/weddopsmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xs60ndbfp"/><path class="vcinbgazm"/><path class="weddopsmh"/></g>`,
		"fallback": "kubai-line:square-split-vertical",
	});
}

export default Component;
