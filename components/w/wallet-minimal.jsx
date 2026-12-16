import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/t/tzrl57bhm.css';
import '../../css/e/ern0rvb5o.css';
import '../../css/b/b6pjfv1yt.css';
import '../../css/m/m-e27koyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGjfKxjeiv" x1="0" x2="0" y1="-39.35" y2="80.65" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGAyroQdAt" x1="2.1" x2="21.9" y1="4.6" y2="21.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGjfKxjeiv)" class="tzrl57bhm wm-shadow"/><path class="ern0rvb5o wm-k"/><path fill="url(#SVGAyroQdAt)" class="b6pjfv1yt wm-k"/><path class="m-e27koyn wm-a"/></g>`,
		"fallback": "withicons-suite:wallet-minimal",
	});
}

export default Component;
