import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/q/qmtox1fcf.css';
import '../../css/u/u2cypj0tg.css';
import '../../css/d/d_4yuibea.css';
import '../../css/i/igmcerwad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGYMQoCdVP" x1="0" x2="0" y1="-47.2" y2="72.8" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGSglnzd1R" x1="1.8" x2="21.4" y1="1.6" y2="21.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGYMQoCdVP)" class="qmtox1fcf wm-shadow"/><path class="u2cypj0tg wm-k"/><path fill="url(#SVGSglnzd1R)" class="d_4yuibea wm-k"/><path class="igmcerwad wm-a"/></g>`,
		"fallback": "withicons-suite:squirrel",
	});
}

export default Component;
