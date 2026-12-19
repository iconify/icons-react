import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/jxdznlbxv.css';
import '../../css/b/biyrhsbma.css';
import '../../css/s/s_dgsr2tq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="jxdznlbxv"/><path class="biyrhsbma"/><path class="s_dgsr2tq"/></g></g>`,
		"fallback": "fmicon:dai-dai-twotone",
	});
}

export default Component;
