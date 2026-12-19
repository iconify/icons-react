import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/my-0f5bhp.css';
import '../../css/u/us2n77fkt.css';
import '../../css/d/dlz1vsw1m.css';
import '../../css/p/plt3i3oco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="my-0f5bhp"/><path class="us2n77fkt"/></g><path class="dlz1vsw1m"/><path class="plt3i3oco"/></g>`,
		"fallback": "fmicon:decred-dcr-duotone",
	});
}

export default Component;
