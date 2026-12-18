import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kk05o5b_l.css';
import '../../css/z/znwdf6b9y.css';
import '../../css/w/w8dltjs0h.css';
import '../../css/w/w-6j8hb9j.css';
import '../../css/e/erf8l4xce.css';
import '../../css/v/vucbnbbhu.css';
import '../../css/s/sacrs404e.css';
import '../../css/s/ssofjby4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kk05o5b_l"/><path class="znwdf6b9y"/><path class="w8dltjs0h"/><path class="w-6j8hb9j"/><path class="erf8l4xce"/><path class="vucbnbbhu"/><path class="sacrs404e"/><path class="ssofjby4d"/></g>`,
		"fallback": "biskit:loader-dashes",
	});
}

export default Component;
