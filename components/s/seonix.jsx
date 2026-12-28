import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wus6rebkn.css';
import '../../css/l/lejrb_q5w.css';
import '../../css/v/ve2jebcde.css';
import '../../css/d/dztjrlbsy.css';
import '../../css/e/ecm197qiq.css';
import '../../css/r/r-bhk5bxm.css';
import '../../css/u/ufgovfrzl.css';
import '../../css/q/qksq_ubpp.css';
import '../../css/s/sai1sye2e.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><radialGradient id="SVGfHNTYMrk" cx="30" cy="470" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" class="wus6rebkn"/><stop offset=".45" class="lejrb_q5w"/><stop offset="1" class="ve2jebcde"/></radialGradient><radialGradient id="SVGvHFT9dWC" cx="482" cy="470" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" class="dztjrlbsy"/><stop offset=".4" class="ecm197qiq"/><stop offset="1" class="r-bhk5bxm"/></radialGradient></defs><path class="ufgovfrzl"/><path fill="url(#SVGfHNTYMrk)" class="qksq_ubpp"/><path fill="url(#SVGvHFT9dWC)" class="qksq_ubpp"/><path class="sai1sye2e"/>`,
		"fallback": "thesvg-color:seonix",
	});
}

export default Component;
