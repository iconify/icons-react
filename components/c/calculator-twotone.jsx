import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9lnuw1-z.css';
import '../../css/r/rgmhvcgex.css';
import '../../css/y/yq-7lp9ju.css';
import '../../css/f/fuxc2mbxr.css';
import '../../css/q/qyoonsvec.css';
import '../../css/o/obmwthb2f.css';
import '../../css/m/ml8m6l7cr.css';
import '../../css/l/le2jppbvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p9lnuw1-z"/><path class="rgmhvcgex"/><path class="yq-7lp9ju"/><path class="fuxc2mbxr"/><path class="qyoonsvec"/><path class="obmwthb2f"/><path class="ml8m6l7cr"/><path class="le2jppbvq"/></g>`,
		"fallback": "fmicon:calculator-twotone",
	});
}

export default Component;
