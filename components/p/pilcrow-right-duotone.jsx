import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jv9n2xbcl.css';
import '../../css/l/l7kqg2bka.css';
import '../../css/j/jgsw34b0r.css';
import '../../css/w/wd-gf2acs.css';
import '../../css/n/nn_1jxbgu.css';
import '../../css/c/cmb7dmbhv.css';
import '../../css/l/lzwfq14fm.css';
import '../../css/o/olqp5-9mh.css';
import '../../css/y/yu4xm_znn.css';
import '../../css/q/q7afd3b7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jv9n2xbcl"/><path class="l7kqg2bka"/><path class="jgsw34b0r"/><path class="wd-gf2acs"/><path class="nn_1jxbgu"/><path class="cmb7dmbhv"/><path class="lzwfq14fm"/><path class="olqp5-9mh"/><path class="yu4xm_znn"/><path class="q7afd3b7j"/></g>`,
		"fallback": "kineticons:pilcrow-right-duotone",
	});
}

export default Component;
