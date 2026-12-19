import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dvc68m7jv.css';
import '../../css/y/yorv48b2i.css';
import '../../css/q/q1gvnkeuc.css';
import '../../css/j/jn1b8d-lr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dvc68m7jv"/><path class="yorv48b2i"/><path class="q1gvnkeuc"/><path class="jn1b8d-lr"/></g>`,
		"fallback": "fmicon:okb-okb-broken",
	});
}

export default Component;
