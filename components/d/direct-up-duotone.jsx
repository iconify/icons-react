import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g5gjscb9s.css';
import '../../css/s/sptai_g7r.css';
import '../../css/d/dy547ob8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g5gjscb9s"/><path class="sptai_g7r"/></g><path class="dy547ob8n"/></g>`,
		"fallback": "fmicon:direct-up-duotone",
	});
}

export default Component;
