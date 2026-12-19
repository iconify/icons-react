import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ejc2--bvp.css';
import '../../css/z/zxqxu6bol.css';
import '../../css/a/apkiv1b5j.css';
import '../../css/v/vogjkubxe.css';
import '../../css/h/h7n4tv2mk.css';
import '../../css/u/uq_beggwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ejc2--bvp"/><path class="zxqxu6bol"/><path class="apkiv1b5j"/></g><path class="vogjkubxe"/><path class="h7n4tv2mk"/><path class="uq_beggwb"/></g>`,
		"fallback": "fmicon:notification-duotone",
	});
}

export default Component;
