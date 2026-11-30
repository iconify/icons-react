import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ltk_a13st.css';
import '../../css/w/wuq-v6bhs.css';
import '../../css/v/vv2hbk43d.css';
import '../../css/p/pa4q7pcwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ltk_a13st"/><path class="wuq-v6bhs"/><path class="vv2hbk43d"/><path class="pa4q7pcwb"/></g>`,
		"fallback": "kubai-line:hot-air-balloon",
	});
}

export default Component;
