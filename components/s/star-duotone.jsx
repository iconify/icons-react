import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/euqfsv5qn.css';
import '../../css/s/s92eo4bhy.css';
import '../../css/n/nl9szp3-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="euqfsv5qn"/><path class="s92eo4bhy"/></g><path class="nl9szp3-r"/></g>`,
		"fallback": "fmicon:star-duotone",
	});
}

export default Component;
