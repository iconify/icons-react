import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g9fh5bc3j.css';
import '../../css/q/q7qe77g2f.css';
import '../../css/x/x0971lbup.css';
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
		"content": `<g class="hntgybcog"><path class="g9fh5bc3j"/><path class="q7qe77g2f"/><path class="x0971lbup"/><path class="u045w5bnz"/><path class="lnjz3abtl"/></g>`,
		"fallback": "fmicon:usd-coin-usdc",
	});
}

export default Component;
