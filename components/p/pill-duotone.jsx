import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/t4i9t5bbj.css';
import '../../css/p/pvdt09tve.css';
import '../../css/s/saa-03boh.css';
import '../../css/b/bkm1c3muz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="t4i9t5bbj"/><path class="pvdt09tve"/></g><path class="saa-03boh"/><path class="bkm1c3muz"/></g>`,
		"fallback": "fmicon:pill-duotone",
	});
}

export default Component;
