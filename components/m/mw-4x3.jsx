import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tgrq921at.css';
import '../../css/v/vfq2o8b8e.css';
import '../../css/w/wev-pb_km.css';
import '../../css/o/ofl_hln2q.css';
import '../../css/k/k18yckc5p.css';
import '../../css/v/vxci-bb6c.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tgrq921at"/><circle class="vfq2o8b8e"/><path class="wev-pb_km"/><path class="ofl_hln2q"/><path class="k18yckc5p"/><path class="vxci-bb6c"/>`,
		"fallback": "flag:mw-4x3",
	});
}

export default Component;
