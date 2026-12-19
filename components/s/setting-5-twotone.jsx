import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/llqj8h4yq.css';
import '../../css/m/mzkczby5j.css';
import '../../css/k/ksp4ymrfi.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/ngurbubgb.css';
import '../../css/c/cc8bd31wj.css';
import '../../css/u/ujnlwm-ha.css';
import '../../css/n/n9de96brg.css';
import '../../css/z/zogg2acor.css';
import '../../css/v/vn59_jbgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="llqj8h4yq"/><path class="mzkczby5j"/><path class="ksp4ymrfi"/><g class="n52mgrb1s"><path class="ngurbubgb"/><path class="cc8bd31wj"/></g><g class="n52mgrb1s"><path class="ujnlwm-ha"/><path class="n9de96brg"/></g><g class="n52mgrb1s"><path class="zogg2acor"/><path class="vn59_jbgk"/></g></g>`,
		"fallback": "fmicon:setting-5-twotone",
	});
}

export default Component;
