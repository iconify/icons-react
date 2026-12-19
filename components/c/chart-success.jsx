import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/i/i9qngr3lx.css';
import '../../css/h/h_ohm7bbp.css';
import '../../css/n/n2fe_2twb.css';
import '../../css/l/li-43pb8r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="b-2g2_bvn"/><path class="b-2g2_bvn"/><path class="i9qngr3lx"/><path class="h_ohm7bbp"/><path class="n2fe_2twb"/><path class="li-43pb8r"/></g>`,
		"fallback": "fmicon:chart-success",
	});
}

export default Component;
