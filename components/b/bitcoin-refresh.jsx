import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wy1hn9bdz.css';
import '../../css/q/qcd3wcbsw.css';
import '../../css/k/khf9vccak.css';
import '../../css/k/kd6esw4-w.css';
import '../../css/u/uqnqeubtw.css';
import '../../css/w/wekm1pbzp.css';
import '../../css/y/y58s9kife.css';
import '../../css/y/y5uaa2bmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wy1hn9bdz"/><path class="qcd3wcbsw"/><path class="khf9vccak"/><path class="kd6esw4-w"/><path class="uqnqeubtw"/><path class="wekm1pbzp"/><path class="y58s9kife"/><path class="y5uaa2bmc"/></g>`,
		"fallback": "fmicon:bitcoin-refresh",
	});
}

export default Component;
