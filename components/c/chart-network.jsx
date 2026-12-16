import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qp38dxbcy.css';
import '../../css/o/o2aui6qyn.css';
import '../../css/l/lnrs5nb-v.css';
import '../../css/h/hemvqqbjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="qp38dxbcy"/><path class="o2aui6qyn wm-k"/><path class="lnrs5nb-v wm-a"/><path class="hemvqqbjn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-network",
	});
}

export default Component;
