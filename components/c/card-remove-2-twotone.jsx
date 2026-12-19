import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/njjdvjfth.css';
import '../../css/b/bp58zb_pl.css';
import '../../css/v/v3kkecbas.css';
import '../../css/z/z9-oi4oel.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/laqalru6i.css';
import '../../css/u/uz_wy8bys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="njjdvjfth"/><path class="bp58zb_pl"/><path class="v3kkecbas"/><path class="z9-oi4oel"/><g class="n52mgrb1s"><path class="laqalru6i"/><path class="uz_wy8bys"/></g></g>`,
		"fallback": "fmicon:card-remove-2-twotone",
	});
}

export default Component;
