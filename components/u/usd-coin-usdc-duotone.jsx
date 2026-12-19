import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/t/tvsbyrbbm.css';
import '../../css/h/h3kpgcclw.css';
import '../../css/x/xntfvu0mx.css';
import '../../css/l/lqvvcz9zq.css';
import '../../css/w/w6pfrkrff.css';
import '../../css/q/qo4_klb6c.css';
import '../../css/a/a5tnm4b4c.css';
import '../../css/b/bh1v72iad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="tvsbyrbbm"/><path class="h3kpgcclw"/><path class="xntfvu0mx"/></g><path class="lqvvcz9zq"/><path class="w6pfrkrff"/><path class="qo4_klb6c"/><path class="a5tnm4b4c"/><path class="bh1v72iad"/></g>`,
		"fallback": "fmicon:usd-coin-usdc-duotone",
	});
}

export default Component;
