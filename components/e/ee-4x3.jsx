import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sqt57y1th.css';
import '../../css/d/dpqcsob2f.css';
import '../../css/d/d20s0p7uf.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sqt57y1th"/><path class="dpqcsob2f"/><path class="d20s0p7uf"/>`,
		"fallback": "flag:ee-4x3",
	});
}

export default Component;
