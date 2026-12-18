import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/e/ew014bcqo.css';
import '../../css/p/pqdbmp06n.css';
import '../../css/w/wpl9bpb9y.css';
import '../../css/k/k1hf_g4on.css';
import '../../css/e/e35zdkbxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="ew014bcqo"/><path class="pqdbmp06n"/><path class="wpl9bpb9y"/><path class="k1hf_g4on"/><path class="e35zdkbxc"/></g>`,
		"fallback": "biskit:element-add",
	});
}

export default Component;
