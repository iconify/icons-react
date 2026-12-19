import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s1mgorbzc.css';
import '../../css/g/gqgjv8b1s.css';
import '../../css/x/xgbe5ycle.css';
import '../../css/t/t8s-emv0j.css';
import '../../css/x/xf8f3e6ax.css';
import '../../css/p/p9umo9bxx.css';
import '../../css/n/ndd_7mo4c.css';
import '../../css/g/g0u-efl8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s1mgorbzc"/><path class="gqgjv8b1s"/><path class="xgbe5ycle"/><path class="t8s-emv0j"/></g><path class="xf8f3e6ax"/><path class="p9umo9bxx"/><path class="ndd_7mo4c"/><path class="g0u-efl8n"/></g>`,
		"fallback": "fmicon:message-duotone",
	});
}

export default Component;
