import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pbo278p9l.css';
import '../../css/n/nlg8zj4vo.css';
import '../../css/u/u4bpb0h5b.css';
import '../../css/e/evx7mcbxc.css';
import '../../css/v/vqjmhgbgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="pbo278p9l"/><path class="nlg8zj4vo wm-shine"/><path class="u4bpb0h5b wm-k"/><path class="evx7mcbxc wm-a"/><path class="vqjmhgbgi wm-deco"/></g>`,
		"fallback": "withicons-kawaii:firecracker",
	});
}

export default Component;
