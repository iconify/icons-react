import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r4tc6ybzd.css';
import '../../css/q/qi6ue37aj.css';
import '../../css/z/zv1t_r2fs.css';
import '../../css/y/yzj653_qs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r4tc6ybzd"/><path class="qi6ue37aj"/></g><path class="zv1t_r2fs"/><path class="yzj653_qs"/></g>`,
		"fallback": "fmicon:cloud-duotone",
	});
}

export default Component;
