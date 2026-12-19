import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v9zhc7b5u.css';
import '../../css/n/n3yuppbzg.css';
import '../../css/a/ape-wabsd.css';
import '../../css/o/ojc94ab0k.css';
import '../../css/e/euek5ps2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v9zhc7b5u"/><path class="n3yuppbzg"/><path class="ape-wabsd"/></g><path class="ojc94ab0k"/><path class="euek5ps2c"/></g>`,
		"fallback": "fmicon:polygon-matic-duotone",
	});
}

export default Component;
