import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vfylj3b3o.css';
import '../../css/o/o5mljgbpd.css';
import '../../css/o/oheub1d8k.css';
import '../../css/c/csac9jvtl.css';
import '../../css/v/vxuqhab0r.css';
import '../../css/w/w_1wfmbxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="vfylj3b3o wm-k"/><path class="o5mljgbpd wm-a"/><path class="oheub1d8k wm-shadow"/><path class="csac9jvtl wm-k"/><path class="vxuqhab0r wm-a"/><path class="w_1wfmbxq wm-s"/></g>`,
		"fallback": "withicons:monitor-check-engrave",
	});
}

export default Component;
