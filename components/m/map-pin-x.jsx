import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z_chs4b_e.css';
import '../../css/a/atr8hqb_v.css';
import '../../css/z/zv8c8mbtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z_chs4b_e"/><path class="atr8hqb_v"/><path class="zv8c8mbtn"/></g>`,
		"fallback": "kubai-line:map-pin-x",
	});
}

export default Component;
