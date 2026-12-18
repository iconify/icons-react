import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/y/yirxaabex.css';
import '../../css/q/qm_skibkb.css';
import '../../css/o/ozmcjsi6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciskmib3d"/><path class="dxon-mtqm"/><path class="yirxaabex"/><path class="qm_skibkb"/><path class="ozmcjsi6r"/></g>`,
		"fallback": "biskit:basketball",
	});
}

export default Component;
