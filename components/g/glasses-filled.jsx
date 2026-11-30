import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jrrav1b8e.css';
import '../../css/x/xlven9bml.css';
import '../../css/u/uwzelkazl.css';
import '../../css/o/o3sh9uvuj.css';
import '../../css/z/zm_i2lgxu.css';
import '../../css/t/tkfwn_bct.css';
import '../../css/t/ts0l9yzyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jrrav1b8e"/><path class="xlven9bml"/><path class="uwzelkazl"/><path class="o3sh9uvuj"/><path class="zm_i2lgxu"/><path class="tkfwn_bct"/><path class="ts0l9yzyy"/></g>`,
		"fallback": "kineticons:glasses-filled",
	});
}

export default Component;
