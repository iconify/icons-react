import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/aahvpzb-z.css';
import '../../css/f/fcmoyqbmm.css';
import '../../css/q/q_woa3n-a.css';
import '../../css/i/iwjo-q25r.css';
import '../../css/b/bg_iq_1or.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="aahvpzb-z"/><path class="fcmoyqbmm"/></g><path class="q_woa3n-a"/><path class="iwjo-q25r"/><path class="bg_iq_1or"/></g>`,
		"fallback": "fmicon:lamp-duotone",
	});
}

export default Component;
