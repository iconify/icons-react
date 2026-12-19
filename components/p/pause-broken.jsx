import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kab6k9b_o.css';
import '../../css/i/i-98bt6os.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kab6k9b_o"/><path class="i-98bt6os"/></g>`,
		"fallback": "fmicon:pause-broken",
	});
}

export default Component;
