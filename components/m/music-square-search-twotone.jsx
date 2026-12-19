import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/blbrmfb9y.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/mops0tbnz.css';
import '../../css/v/vg3lo64sd.css';
import '../../css/i/iyo_lub5b.css';
import '../../css/e/ezb3n0b5y.css';
import '../../css/v/v7thf-blw.css';
import '../../css/z/z5y2axbsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="blbrmfb9y"/><g class="n52mgrb1s"><path class="mops0tbnz"/><path class="vg3lo64sd"/><path class="iyo_lub5b"/><path class="ezb3n0b5y"/></g><path class="v7thf-blw"/><path class="z5y2axbsm"/></g>`,
		"fallback": "fmicon:music-square-search-twotone",
	});
}

export default Component;
