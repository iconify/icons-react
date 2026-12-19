import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/u/uk6zfc7mz.css';
import '../../css/m/m76oyylwm.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/c/c7nh42bre.css';
import '../../css/n/n4inj9bzn.css';
import '../../css/k/kzuaz1x-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="uk6zfc7mz"/><path class="m76oyylwm"/></g><path class="g7faa2bnd"/><path class="c7nh42bre"/><path class="n4inj9bzn"/><path class="kzuaz1x-m"/></g>`,
		"fallback": "fmicon:receive-square-2-duotone",
	});
}

export default Component;
