import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yw2wdncae.css';
import '../../css/v/vo6k9jbwx.css';
import '../../css/f/fjqadobko.css';
import '../../css/l/lvqa-nbdp.css';
import '../../css/b/bovdfc-dh.css';
import '../../css/o/os1y_0bdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="yw2wdncae"/><path class="vo6k9jbwx"/><path class="fjqadobko"/><path class="lvqa-nbdp"/><path class="bovdfc-dh"/><path class="os1y_0bdi"/></g>`,
		"fallback": "fmicon:house-2-broken",
	});
}

export default Component;
