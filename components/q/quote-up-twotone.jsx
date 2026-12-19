import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/op2mbkhuk.css';
import '../../css/t/t2s-rybir.css';
import '../../css/g/gkycxp3fv.css';
import '../../css/m/mvpj73bep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="op2mbkhuk"/><path class="t2s-rybir"/></g><path class="gkycxp3fv"/><path class="mvpj73bep"/></g>`,
		"fallback": "fmicon:quote-up-twotone",
	});
}

export default Component;
