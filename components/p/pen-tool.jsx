import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tivvgxvcn.css';
import '../../css/m/m5n9_1beq.css';
import '../../css/f/flmkauqib.css';
import '../../css/k/k8_8vxi_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tivvgxvcn"/><path class="m5n9_1beq"/><path class="flmkauqib"/><path class="k8_8vxi_r"/></g>`,
		"fallback": "biskit:pen-tool",
	});
}

export default Component;
