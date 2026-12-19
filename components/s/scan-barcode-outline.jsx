import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bch8veucw.css';
import '../../css/z/zcb6j4b0k.css';
import '../../css/x/x3v9sw5ne.css';
import '../../css/z/z4g2ijpvn.css';
import '../../css/f/fbp2o677h.css';
import '../../css/c/cnhnf0buz.css';
import '../../css/l/lgs5i8b0z.css';
import '../../css/f/fx8g3_x2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bch8veucw"/><path class="zcb6j4b0k"/><path class="x3v9sw5ne"/><path class="z4g2ijpvn"/><path class="fbp2o677h"/><path class="cnhnf0buz"/><path class="lgs5i8b0z"/><path class="fx8g3_x2n"/></g>`,
		"fallback": "fmicon:scan-barcode-outline",
	});
}

export default Component;
