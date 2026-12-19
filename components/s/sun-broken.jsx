import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_wyhm3-q.css';
import '../../css/x/x2b06jccs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m_wyhm3-q"/><path class="x2b06jccs"/></g>`,
		"fallback": "fmicon:sun-broken",
	});
}

export default Component;
