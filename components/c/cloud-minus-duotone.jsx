import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ubkgqvcuv.css';
import '../../css/e/ez2yud_9c.css';
import '../../css/h/hoksmlb5h.css';
import '../../css/q/q9aoh_ixq.css';
import '../../css/p/pl5k-bcgl.css';
import '../../css/q/qcbux5bbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ubkgqvcuv"/><path class="ez2yud_9c"/></g><path class="hoksmlb5h"/><path class="q9aoh_ixq"/><path class="pl5k-bcgl"/><path class="qcbux5bbk"/></g>`,
		"fallback": "fmicon:cloud-minus-duotone",
	});
}

export default Component;
