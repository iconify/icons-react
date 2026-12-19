import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mbn1q90il.css';
import '../../css/h/h2hs9dhet.css';
import '../../css/m/m56ozq12f.css';
import '../../css/g/g5g8-36hl.css';
import '../../css/h/h5cdxkjgp.css';
import '../../css/b/bkjxubq3u.css';
import '../../css/d/dc31fibku.css';
import '../../css/w/w4jv0xbsb.css';
import '../../css/n/nvriobb8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mbn1q90il"/><path class="h2hs9dhet"/><path class="m56ozq12f"/><path class="g5g8-36hl"/></g><path class="h5cdxkjgp"/><path class="bkjxubq3u"/><path class="dc31fibku"/><path class="w4jv0xbsb"/><path class="nvriobb8w"/></g>`,
		"fallback": "fmicon:house-2-duotone",
	});
}

export default Component;
