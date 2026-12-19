import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1gvnkeuc.css';
import '../../css/s/sphtaub1i.css';
import '../../css/y/yhxvt_bwq.css';
import '../../css/l/l4lojhqug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q1gvnkeuc"/><path class="sphtaub1i"/><path class="yhxvt_bwq"/><path class="l4lojhqug"/></g>`,
		"fallback": "fmicon:user-minus",
	});
}

export default Component;
