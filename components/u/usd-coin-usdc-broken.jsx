import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tkloodbgc.css';
import '../../css/g/gzuk99tqo.css';
import '../../css/y/ydm8blbtw.css';
import '../../css/u/u045w5bnz.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tkloodbgc"/><path class="gzuk99tqo"/><path class="ydm8blbtw"/><path class="u045w5bnz"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:usd-coin-usdc-broken",
	});
}

export default Component;
