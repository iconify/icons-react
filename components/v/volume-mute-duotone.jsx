import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kzl_yxbjj.css';
import '../../css/r/rhfmf6b3l.css';
import '../../css/t/twv3j4isz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kzl_yxbjj"/><path class="rhfmf6b3l"/></g><path class="twv3j4isz"/></g>`,
		"fallback": "fmicon:volume-mute-duotone",
	});
}

export default Component;
