import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/g/g1zy4mb1y.css';
import '../../css/n/nkxto7bto.css';
import '../../css/o/odxk361eo.css';
import '../../css/u/uc65qmpny.css';
import '../../css/r/rd1-89b9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGHDmqXcrS" x1="0" x2="0" y1="-40" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGngjUpbSe" x1="2.75" x2="21.25" y1="7" y2="19.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGHDmqXcrS)" class="g1zy4mb1y wm-shadow"/><path class="nkxto7bto wm-k"/><path fill="url(#SVGngjUpbSe)" class="odxk361eo wm-k"/><path class="uc65qmpny wm-k"/><path class="rd1-89b9m wm-shine"/></g>`,
		"fallback": "withicons-suite:dumpling",
	});
}

export default Component;
