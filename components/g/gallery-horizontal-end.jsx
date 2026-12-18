import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m-jp2cb_t.css';
import '../../css/h/hdrk9h-zy.css';
import '../../css/i/imy69sb_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m-jp2cb_t"/><path class="hdrk9h-zy"/><path class="imy69sb_x"/></g>`,
		"fallback": "kubai-line:gallery-horizontal-end",
	});
}

export default Component;
