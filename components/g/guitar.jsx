import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dlzfiwbia.css';
import '../../css/o/odzsinbaw.css';
import '../../css/n/n_i4zsbxu.css';
import '../../css/g/glx3n-eht.css';
import '../../css/l/l-11vve4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="dlzfiwbia wm-shadow"/><path class="odzsinbaw wm-shadow"/><path class="n_i4zsbxu"/><path class="glx3n-eht"/><path class="l-11vve4g"/></g>`,
		"fallback": "withicons-brutal:guitar",
	});
}

export default Component;
