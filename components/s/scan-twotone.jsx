import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/n/nchx2lred.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/q/q6in70von.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/a83v63b2m.css';
import '../../css/r/r_v3pmbvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="nchx2lred"/><path class="ejisfvdhu"/><path class="q6in70von"/><g class="n52mgrb1s"><path class="a83v63b2m"/><path class="r_v3pmbvg"/></g></g>`,
		"fallback": "fmicon:scan-twotone",
	});
}

export default Component;
