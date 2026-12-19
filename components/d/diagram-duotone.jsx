import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/ht7k1bb5p.css';
import '../../css/y/yzxtjfbcv.css';
import '../../css/e/eiirq3bmx.css';
import '../../css/u/u-0m9ab5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ht7k1bb5p"/><path class="yzxtjfbcv"/></g><path class="eiirq3bmx"/><path class="u-0m9ab5y"/></g>`,
		"fallback": "fmicon:diagram-duotone",
	});
}

export default Component;
