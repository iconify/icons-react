import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bch8veucw.css';
import '../../css/z/zcb6j4b0k.css';
import '../../css/x/x3v9sw5ne.css';
import '../../css/z/z4g2ijpvn.css';
import '../../css/r/rzrdo_bmf.css';
import '../../css/u/uy-b-ab2j.css';
import '../../css/b/bcoye_i7s.css';
import '../../css/u/ue3u-ygik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bch8veucw"/><path class="zcb6j4b0k"/><path class="x3v9sw5ne"/><path class="z4g2ijpvn"/><path class="rzrdo_bmf"/><path class="uy-b-ab2j"/><path class="bcoye_i7s"/><path class="ue3u-ygik"/></g>`,
		"fallback": "fmicon:scan-barcode-bold",
	});
}

export default Component;
