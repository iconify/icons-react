import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtgb_hznf.css';
import '../../css/t/t9w7bqbmd.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qtgb_hznf"/><path class="t9w7bqbmd"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:profile-circle-broken",
	});
}

export default Component;
