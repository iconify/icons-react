import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/ims1nubvl.css';
import '../../css/x/x3016myum.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/b/bgadcnt-d.css';
import '../../css/s/swoa6rbmv.css';
import '../../css/b/bo2nugbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ims1nubvl"/><path class="x3016myum"/><g class="n52mgrb1s"><path class="bgadcnt-d"/><path class="swoa6rbmv"/></g><path class="bo2nugbvx"/></g>`,
		"fallback": "fmicon:cloud-remove-twotone",
	});
}

export default Component;
