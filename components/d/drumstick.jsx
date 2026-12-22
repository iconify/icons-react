import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n2kv54jih.css';
import '../../css/x/xv5h99wpc.css';
import '../../css/e/e_r8niwlx.css';
import '../../css/x/xzq-voxam.css';
import '../../css/c/c27t8ac_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="n2kv54jih"/><path class="xv5h99wpc"/><path class="e_r8niwlx"/><path class="xzq-voxam"/><path class="c27t8ac_c"/></g>`,
		"fallback": "matita:drumstick",
	});
}

export default Component;
