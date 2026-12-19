import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_sq-m28l.css';
import '../../css/d/d0d6oeb0u.css';
import '../../css/s/s_xrrabsf.css';
import '../../css/i/i4p91xdcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l_sq-m28l"/><path class="d0d6oeb0u"/><path class="s_xrrabsf"/><path class="i4p91xdcw"/></g>`,
		"fallback": "fmicon:smart-home-twotone",
	});
}

export default Component;
