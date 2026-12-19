import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/g/gr6cd7boa.css';
import '../../css/b/b84i6sbup.css';
import '../../css/u/uy_w0fbul.css';
import '../../css/u/upfyjdb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="gr6cd7boa"/></g><path class="b84i6sbup"/><path class="uy_w0fbul"/><path class="upfyjdb8y"/></g>`,
		"fallback": "fmicon:arrow-left-3-duotone",
	});
}

export default Component;
