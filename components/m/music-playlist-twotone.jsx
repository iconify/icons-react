import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ydlelpbyk.css';
import '../../css/c/cv79abblz.css';
import '../../css/b/bz_gadczn.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/c7z6_gbot.css';
import '../../css/l/lti1msbpo.css';
import '../../css/e/equk32bll.css';
import '../../css/e/egq9alk4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ydlelpbyk"/><path class="cv79abblz"/><path class="bz_gadczn"/><g class="n52mgrb1s"><path class="c7z6_gbot"/><path class="lti1msbpo"/><path class="equk32bll"/><path class="egq9alk4q"/></g></g>`,
		"fallback": "fmicon:music-playlist-twotone",
	});
}

export default Component;
