import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/t7o2rjzux.css';
import '../../css/a/a93bmr5pl.css';
import '../../css/m/maoyh3b9q.css';
import '../../css/x/xh884i_hh.css';
import '../../css/x/x1sgvvxqg.css';
import '../../css/s/seyfm9brf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="t7o2rjzux"/><path class="a93bmr5pl"/></g><path class="maoyh3b9q"/><path class="xh884i_hh"/><path class="x1sgvvxqg"/><path class="seyfm9brf"/></g>`,
		"fallback": "fmicon:monitor-duotone",
	});
}

export default Component;
