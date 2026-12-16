import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jolsm6b2v.css';
import '../../css/t/ttr577bep.css';
import '../../css/l/lmxf25qvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jolsm6b2v wm-a"/><path class="ttr577bep wm-k"/><path class="lmxf25qvi wm-a"/></g>`,
		"fallback": "withicons:file-box-sketch",
	});
}

export default Component;
