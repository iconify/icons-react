import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dm7cc29ov.css';
import '../../css/c/ciyv5-mdf.css';
import '../../css/d/dg20agbgg.css';
import '../../css/w/wkguxlbwn.css';
import '../../css/h/hwdao7bmd.css';
import '../../css/y/y0mt_u-hv.css';
import '../../css/y/ytmt8f3gd.css';
import '../../css/y/yl-icf4hs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dm7cc29ov"/><path class="ciyv5-mdf"/><path class="dg20agbgg"/></g><path class="wkguxlbwn"/><path class="hwdao7bmd"/><path class="y0mt_u-hv"/><path class="ytmt8f3gd"/><path class="yl-icf4hs"/></g>`,
		"fallback": "fmicon:play-remove-duotone",
	});
}

export default Component;
