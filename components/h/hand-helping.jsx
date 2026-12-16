import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/l/lj6cs7bwj.css';
import '../../css/r/r3iwaj7yg.css';
import '../../css/f/f6rpvtb4p.css';
import '../../css/l/ldyt49tzz.css';
import '../../css/y/y19mc8czi.css';
import '../../css/l/liaaylb6y.css';
import '../../css/s/s5t6pnb1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGdrMGuSju" x1="8.29" x2="14.29" y1="10.56" y2="22.25" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGdrMGuSju)" class="lj6cs7bwj"/><path class="r3iwaj7yg wm-a"/><path class="f6rpvtb4p wm-shine"/><path class="ldyt49tzz wm-k"/><path class="wm-k y19mc8czi"/><path class="liaaylb6y wm-k"/><path class="s5t6pnb1q wm-shine"/></g>`,
		"fallback": "withicons-utsav:hand-helping",
	});
}

export default Component;
