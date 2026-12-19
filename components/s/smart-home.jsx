import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_sq-m28l.css';
import '../../css/p/pc60mpb-p.css';
import '../../css/e/e8xzpy16i.css';
import '../../css/w/wx07gjntp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l_sq-m28l"/><path class="pc60mpb-p"/><path class="e8xzpy16i"/><path class="wx07gjntp"/></g>`,
		"fallback": "fmicon:smart-home",
	});
}

export default Component;
