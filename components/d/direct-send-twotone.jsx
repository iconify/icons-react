import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/w/wzx_pgbcl.css';
import '../../css/f/f3ht2mbis.css';
import '../../css/f/fm8k9sbta.css';
import '../../css/b/b2t3is7-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="wzx_pgbcl"/><path class="f3ht2mbis"/></g><path class="fm8k9sbta"/><path class="b2t3is7-v"/></g>`,
		"fallback": "fmicon:direct-send-twotone",
	});
}

export default Component;
