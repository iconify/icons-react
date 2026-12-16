import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/h/hgm7bvr9k.css';
import '../../css/t/tbac_0b6z.css';
import '../../css/m/mclwg15pd.css';
import '../../css/a/ane5pop8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGLvo5ieAd" x1="0" x2="0" y1="1.01" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVG92iMnbtd" x1="2" x2="22" y1="1.01" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGLvo5ieAd)" stroke="url(#SVG92iMnbtd)" class="hgm7bvr9k wm-k"/><path fill="url(#SVG92iMnbtd)" class="tbac_0b6z wm-a"/><path class="mclwg15pd wm-shine"/><path class="ane5pop8w wm-shine"/></g>`,
		"fallback": "withicons-lunar:square-split-horizontal",
	});
}

export default Component;
