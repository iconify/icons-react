import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s19eiptpc.css';
import '../../css/z/ztrcj4_qo.css';
import '../../css/q/qyvf5w1lz.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="s19eiptpc"/><path class="ztrcj4_qo"/><path class="qyvf5w1lz"/>`,
		"fallback": "selfhst:keptbox",
	});
}

export default Component;
