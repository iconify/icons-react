import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gklhx3bqs.css';
import '../../css/e/eg23tu91o.css';
import '../../css/q/q8t_5ccve.css';
import '../../css/k/kat5inbgk.css';
import '../../css/s/snhbcpbku.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/d/dk7ma5pkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><g class="gklhx3bqs"><path class="eg23tu91o"/><path class="q8t_5ccve"/></g><path class="kat5inbgk"/><path class="snhbcpbku"/><path class="g6vr5tzqg"/><path class="dk7ma5pkz"/></g>`,
		"fallback": "fmicon:bag-cross-twotone",
	});
}

export default Component;
