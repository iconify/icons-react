import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ek9o5k4jz.css';
import '../../css/u/u2f4u8crc.css';
import '../../css/f/fyj_d7bbs.css';
import '../../css/z/zzogdba_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ek9o5k4jz"/><path class="u2f4u8crc"/><path class="fyj_d7bbs"/><path class="zzogdba_x"/></g>`,
		"fallback": "kubai-line:teapot",
	});
}

export default Component;
