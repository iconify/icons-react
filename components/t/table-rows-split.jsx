import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t9myr0ejg.css';
import '../../css/q/qejq9ab8o.css';
import '../../css/s/sdv9zac6v.css';
import '../../css/x/xf20eu_3h.css';
import '../../css/q/qxzgijuhc.css';
import '../../css/i/icr9iqbnw.css';
import '../../css/i/ioph5xbej.css';
import '../../css/t/t0ann-bee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t9myr0ejg"/><path class="qejq9ab8o"/><path class="sdv9zac6v"/><path class="xf20eu_3h"/><path class="qxzgijuhc"/><path class="icr9iqbnw"/><path class="ioph5xbej"/><path class="t0ann-bee"/></g>`,
		"fallback": "biskit:table-rows-split",
	});
}

export default Component;
