import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tz8n_9bnl.css';
import '../../css/i/iyplvcb6r.css';
import '../../css/q/qtqh1prhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tz8n_9bnl"/><path class="iyplvcb6r"/></g><path class="qtqh1prhc"/></g>`,
		"fallback": "fmicon:arrow-up-duotone",
	});
}

export default Component;
