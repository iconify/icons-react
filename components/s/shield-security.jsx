import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nporhcc9l.css';
import '../../css/g/g6og2lb4m.css';
import '../../css/j/jrxwwdrxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nporhcc9l"/><path class="g6og2lb4m"/><path class="jrxwwdrxe"/></g>`,
		"fallback": "fmicon:shield-security",
	});
}

export default Component;
