import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/n25162bxg.css';
import '../../css/g/g7asc9m-y.css';
import '../../css/k/kfpzqtb2b.css';
import '../../css/s/swz370b-a.css';
import '../../css/b/b1-ok5bzt.css';
import '../../css/g/g1b3l2bfw.css';
import '../../css/d/d-r-ufb-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="n25162bxg wm-k"/><path class="g7asc9m-y wm-a"/><path class="kfpzqtb2b wm-s"/><path class="swz370b-a wm-shadow"/><path class="b1-ok5bzt wm-k"/><path class="g1b3l2bfw wm-a"/><path class="d-r-ufb-w wm-s"/></g>`,
		"fallback": "withicons:hospital-bed-engrave",
	});
}

export default Component;
