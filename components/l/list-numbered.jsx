import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ku_aqszdw.css';
import '../../css/b/bvps0s7-m.css';
import '../../css/m/mrni85hjf.css';
import '../../css/x/xswcq8bjv.css';
import '../../css/u/uvhzuacyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ku_aqszdw"/><path class="bvps0s7-m"/><path class="mrni85hjf"/><path class="xswcq8bjv"/><path class="uvhzuacyn"/></g>`,
		"fallback": "biskit:list-numbered",
	});
}

export default Component;
