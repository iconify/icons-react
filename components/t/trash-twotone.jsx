import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t1vuzvvzl.css';
import '../../css/s/sw58m7_rq.css';
import '../../css/j/j4atpcusb.css';
import '../../css/v/v8c-c7m_w.css';
import '../../css/b/blnzi9b1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t1vuzvvzl"/><path class="sw58m7_rq"/><path class="j4atpcusb"/><path class="v8c-c7m_w"/><path class="blnzi9b1w"/></g>`,
		"fallback": "fmicon:trash-twotone",
	});
}

export default Component;
