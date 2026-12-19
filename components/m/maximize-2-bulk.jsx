import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/h/ht-9hccuq.css';
import '../../css/d/dvrhmii6e.css';
import '../../css/i/i0i0kfb6m.css';
import '../../css/i/idcchbcxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="ht-9hccuq"/><path class="dvrhmii6e"/><path class="i0i0kfb6m"/><path class="idcchbcxo"/></g>`,
		"fallback": "fmicon:maximize-2-bulk",
	});
}

export default Component;
