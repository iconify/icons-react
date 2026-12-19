import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zbmm93b5y.css';
import '../../css/v/v5661fddk.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/ydm8blbtw.css';
import '../../css/u/u045w5bnz.css';
import '../../css/l/lnjz3abtl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zbmm93b5y"/><path class="v5661fddk"/><g class="n52mgrb1s"><path class="ydm8blbtw"/><path class="u045w5bnz"/></g><path class="lnjz3abtl"/></g>`,
		"fallback": "fmicon:usd-coin-usdc-twotone",
	});
}

export default Component;
