import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zron3qboo.css';
import '../../css/x/xchyjnbie.css';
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
		"content": `<g class="hntgybcog"><path class="zron3qboo"/><path class="xchyjnbie"/><path class="t2s-rybir"/><path class="gkycxp3fv"/><path class="mvpj73bep"/></g>`,
		"fallback": "fmicon:quote-up-broken",
	});
}

export default Component;
