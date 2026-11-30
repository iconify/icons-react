import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nudom_b7y.css';
import '../../css/q/qek14ac-i.css';
import '../../css/p/pu1680q2w.css';
import '../../css/e/et3kr7bpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nudom_b7y"/><path class="qek14ac-i"/><path class="pu1680q2w"/><path class="et3kr7bpb"/></g>`,
		"fallback": "kubai-line:drill",
	});
}

export default Component;
