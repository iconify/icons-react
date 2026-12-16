import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/cc-hphb1z.css';
import '../../css/o/ocasc2bqq.css';
import '../../css/e/e34cknefd.css';
import '../../css/z/z29rnxqgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="cc-hphb1z wm-k"/><path class="ocasc2bqq wm-a"/><path class="e34cknefd wm-k"/><path class="wm-a z29rnxqgv"/></g>`,
		"fallback": "withicons:surfboard-sketch",
	});
}

export default Component;
