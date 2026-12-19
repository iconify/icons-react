import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dvc68m7jv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/yorv48b2i.css';
import '../../css/q/q1gvnkeuc.css';
import '../../css/f/f1_lfcc3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dvc68m7jv"/><g class="n52mgrb1s"><path class="yorv48b2i"/><path class="q1gvnkeuc"/></g><path class="f1_lfcc3q"/></g>`,
		"fallback": "fmicon:okb-okb-twotone",
	});
}

export default Component;
