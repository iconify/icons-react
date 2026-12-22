import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/exw_z4bny.css';
import '../../css/z/z2jcdhbuj.css';
import '../../css/t/tei3febgn.css';
import '../../css/i/iq3gxnxpg.css';
import '../../css/a/ax4g4glgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="exw_z4bny"/><path class="z2jcdhbuj"/><path class="tei3febgn"/><path class="iq3gxnxpg"/><path class="ax4g4glgb"/></g>`,
		"fallback": "matita:cloud-download",
	});
}

export default Component;
