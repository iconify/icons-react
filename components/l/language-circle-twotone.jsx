import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xstn2cc7d.css';
import '../../css/i/iej2f4b_j.css';
import '../../css/n/n1c301hqp.css';
import '../../css/u/uwdkx5bpj.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="xstn2cc7d"/><path class="iej2f4b_j"/><path class="n1c301hqp"/><path class="uwdkx5bpj"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:language-circle-twotone",
	});
}

export default Component;
