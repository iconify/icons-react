import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xswqpvxaz.css';
import '../../css/w/w4tp09bko.css';
import '../../css/q/q5uxk04qw.css';
import '../../css/l/lg-ipj_cp.css';
import '../../css/o/o6g7sgsdg.css';
import '../../css/f/f5073eb4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xswqpvxaz"/><path class="w4tp09bko"/><path class="q5uxk04qw"/></g><path class="lg-ipj_cp"/><path class="o6g7sgsdg"/><path class="f5073eb4m"/></g>`,
		"fallback": "fmicon:terminal-duotone",
	});
}

export default Component;
