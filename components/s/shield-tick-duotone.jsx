import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mvyazqpnw.css';
import '../../css/t/twy1nfb7j.css';
import '../../css/e/enw40ubwr.css';
import '../../css/e/eydhoke_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mvyazqpnw"/><path class="twy1nfb7j"/></g><path class="enw40ubwr"/><path class="eydhoke_f"/></g>`,
		"fallback": "fmicon:shield-tick-duotone",
	});
}

export default Component;
