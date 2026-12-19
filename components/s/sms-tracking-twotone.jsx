import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xtpdisa3c.css';
import '../../css/n/n148k8bqn.css';
import '../../css/j/jnpepvbha.css';
import '../../css/q/q0kawac9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="xtpdisa3c"/><path class="n148k8bqn"/><path class="jnpepvbha"/><path class="q0kawac9q"/></g>`,
		"fallback": "fmicon:sms-tracking-twotone",
	});
}

export default Component;
