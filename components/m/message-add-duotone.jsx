import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ipr6q5bcz.css';
import '../../css/l/ljtrztbdy.css';
import '../../css/k/k8zv9hahs.css';
import '../../css/f/f0ynk4onc.css';
import '../../css/a/a3-ibfbxm.css';
import '../../css/i/ipk3r07-x.css';
import '../../css/m/mx8eobgpm.css';
import '../../css/p/paiqlcboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ipr6q5bcz"/><path class="ljtrztbdy"/><path class="k8zv9hahs"/></g><path class="f0ynk4onc"/><path class="a3-ibfbxm"/><path class="ipk3r07-x"/><path class="mx8eobgpm"/><path class="paiqlcboj"/></g>`,
		"fallback": "fmicon:message-add-duotone",
	});
}

export default Component;
