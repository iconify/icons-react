import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yy7lqjw0h.css';
import '../../css/v/vzvx-fbol.css';
import '../../css/v/v0wj94bqg.css';
import '../../css/m/md-d6g0jo.css';
import '../../css/d/dvbo5-lhy.css';
import '../../css/j/jjkas8t5w.css';
import '../../css/i/ioykszb5w.css';
import '../../css/p/pr_-mwb_k.css';
import '../../css/c/cl4vqizty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yy7lqjw0h"/><path class="vzvx-fbol"/><path class="v0wj94bqg"/><path class="md-d6g0jo"/></g><path class="dvbo5-lhy"/><path class="jjkas8t5w"/><path class="ioykszb5w"/><path class="pr_-mwb_k"/><path class="cl4vqizty"/></g>`,
		"fallback": "fmicon:directbox-send-duotone",
	});
}

export default Component;
