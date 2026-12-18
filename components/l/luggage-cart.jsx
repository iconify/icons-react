import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l22w93bxa.css';
import '../../css/k/k7diuub0m.css';
import '../../css/s/sl_y0rblx.css';
import '../../css/f/f2o84-bxl.css';
import '../../css/b/bpsoznbji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l22w93bxa"/><circle class="k7diuub0m"/><circle class="sl_y0rblx"/><rect class="f2o84-bxl"/><path class="bpsoznbji"/></g>`,
		"fallback": "nodo:luggage-cart",
	});
}

export default Component;
