import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w4dnvccen.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/mops0tbnz.css';
import '../../css/t/tnqkkwbdb.css';
import '../../css/i/iyo_lub5b.css';
import '../../css/y/yq7e9f4uf.css';
import '../../css/d/d4wx4gpvs.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/f/fdj2p9blv.css';
import '../../css/d/dgcxhdbhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w4dnvccen"/><g class="n52mgrb1s"><path class="mops0tbnz"/><path class="tnqkkwbdb"/><path class="iyo_lub5b"/><path class="yq7e9f4uf"/></g><path class="d4wx4gpvs"/><g class="fj-6xh4wb"><path class="fdj2p9blv"/><path class="dgcxhdbhs"/></g></g>`,
		"fallback": "fmicon:music-square-remove-twotone",
	});
}

export default Component;
