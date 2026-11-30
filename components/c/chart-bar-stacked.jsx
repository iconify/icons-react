import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/l/lrxycybwx.css';
import '../../css/m/mqx2fxb5j.css';
import '../../css/h/hfcjqcbhg.css';
import '../../css/k/kgpkrpbys.css';
import '../../css/p/pzjtsygqf.css';
import '../../css/e/epqjfdcbv.css';
import '../../css/m/mg_n7lrss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="lrxycybwx"/><path class="mqx2fxb5j"/><path class="hfcjqcbhg"/><path class="kgpkrpbys"/><path class="pzjtsygqf"/><path class="epqjfdcbv"/><path class="mg_n7lrss"/></g>`,
		"fallback": "kubai-line:chart-bar-stacked",
	});
}

export default Component;
