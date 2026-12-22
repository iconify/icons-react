import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/d0dsjacqt.css';
import '../../css/p/p7t0uwbxz.css';
import '../../css/i/ing_umpzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="d0dsjacqt"/><path class="p7t0uwbxz"/><path class="ing_umpzs"/></g>`,
		"fallback": "matita:file-pen",
	});
}

export default Component;
