import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/piqppl96n.css';
import '../../css/l/l2_29uium.css';
import '../../css/t/t05ztfb9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="piqppl96n"/><path class="l2_29uium"/><path class="t05ztfb9r"/></g>`,
		"fallback": "matita:search-check",
	});
}

export default Component;
