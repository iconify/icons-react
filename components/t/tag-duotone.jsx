import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zqgaz9b1d.css';
import '../../css/p/p64wffhvd.css';
import '../../css/l/l61gksb_v.css';
import '../../css/e/e1yqensui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zqgaz9b1d"/><path class="p64wffhvd"/></g><path class="l61gksb_v"/><path class="e1yqensui"/></g>`,
		"fallback": "fmicon:tag-duotone",
	});
}

export default Component;
