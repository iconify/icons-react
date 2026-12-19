import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/faq01y-jw.css';
import '../../css/s/sphtaub1i.css';
import '../../css/y/yhxvt_bwq.css';
import '../../css/l/l4lojhqug.css';
import '../../css/u/uqj0ppbod.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="faq01y-jw"/><path class="sphtaub1i"/><path class="yhxvt_bwq"/><path class="l4lojhqug"/><path class="uqj0ppbod"/></g>`,
		"fallback": "fmicon:user-add-broken",
	});
}

export default Component;
