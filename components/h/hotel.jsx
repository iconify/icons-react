import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/ppj6xqmsd.css';
import '../../css/l/lsma3ibsn.css';
import '../../css/x/x_pf7acxz.css';
import '../../css/o/oc2_occow.css';
import '../../css/o/opweo0-9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ppj6xqmsd"/><path class="lsma3ibsn"/><path class="x_pf7acxz"/><path class="oc2_occow"/><path class="opweo0-9d"/></g>`,
		"fallback": "matita:hotel",
	});
}

export default Component;
