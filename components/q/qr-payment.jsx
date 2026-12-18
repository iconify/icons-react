import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uw101ob6h.css';
import '../../css/u/utz27db_n.css';
import '../../css/o/o_t35cmgh.css';
import '../../css/r/r32iubbxd.css';
import '../../css/i/ie-69xb3a.css';
import '../../css/r/r_otk8b5z.css';
import '../../css/r/ry9nf5bxs.css';
import '../../css/x/x5rlmsgyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="uw101ob6h"/><rect class="utz27db_n"/><rect class="o_t35cmgh"/><circle class="r32iubbxd"/><circle class="ie-69xb3a"/><circle class="r_otk8b5z"/><circle class="ry9nf5bxs"/><path class="x5rlmsgyk"/></g>`,
		"fallback": "nodo:qr-payment",
	});
}

export default Component;
