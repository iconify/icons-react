import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/n/nchx2lred.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/q/q6in70von.css';
import '../../css/i/ii_jkkbsf.css';
import '../../css/b/bg4neub4z.css';
import '../../css/f/fnbo6fo-n.css';
import '../../css/k/ktw3zqbaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="nchx2lred"/><path class="ejisfvdhu"/><path class="q6in70von"/><path class="ii_jkkbsf"/><path class="bg4neub4z"/><path class="fnbo6fo-n"/><path class="ktw3zqbaz"/></g>`,
		"fallback": "fmicon:scanning-broken",
	});
}

export default Component;
