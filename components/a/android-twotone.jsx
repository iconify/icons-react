import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/od49rebiw.css';
import '../../css/p/povu-5nyb.css';
import '../../css/n/nu7mq_buk.css';
import '../../css/b/bbkmlzb_q.css';
import '../../css/q/q10c8abtv.css';
import '../../css/x/x0x8nsi_e.css';
import '../../css/m/mdmweiimi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="od49rebiw"/><path class="povu-5nyb"/><path class="nu7mq_buk"/><path class="bbkmlzb_q"/><path class="q10c8abtv"/><path class="x0x8nsi_e"/><path class="mdmweiimi"/></g>`,
		"fallback": "fmicon:android-twotone",
	});
}

export default Component;
