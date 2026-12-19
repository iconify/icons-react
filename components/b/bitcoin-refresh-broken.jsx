import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-1w7543d.css';
import '../../css/q/qcd3wcbsw.css';
import '../../css/k/k38-ocbdw.css';
import '../../css/s/sl0jsvbrj.css';
import '../../css/t/tgo_ffbco.css';
import '../../css/y/y3ntkbbyy.css';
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
		"content": `<g class="hntgybcog"><path class="w-1w7543d"/><path class="qcd3wcbsw"/><path class="k38-ocbdw"/><path class="sl0jsvbrj"/><path class="tgo_ffbco"/><path class="y3ntkbbyy"/><path class="uqnqeubtw"/><path class="wekm1pbzp"/><path class="y58s9kife"/><path class="y5uaa2bmc"/></g>`,
		"fallback": "fmicon:bitcoin-refresh-broken",
	});
}

export default Component;
