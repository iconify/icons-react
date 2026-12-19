import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v3f5skd5j.css';
import '../../css/e/ekn5i101l.css';
import '../../css/e/e392gob0v.css';
import '../../css/f/fg1kbwnqr.css';
import '../../css/t/t-ttnbcye.css';
import '../../css/t/tkev98klk.css';
import '../../css/s/sckm-4_kt.css';
import '../../css/h/h7sne13db.css';
import '../../css/x/x5icsbc9v.css';
import '../../css/v/vh_7inqbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v3f5skd5j"/><path class="ekn5i101l"/><path class="e392gob0v"/><path class="fg1kbwnqr"/><path class="t-ttnbcye"/><path class="tkev98klk"/><path class="sckm-4_kt"/><path class="h7sne13db"/><path class="x5icsbc9v"/><path class="vh_7inqbo"/></g>`,
		"fallback": "fmicon:music-filter-broken",
	});
}

export default Component;
