import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gdq-31bbj.css';
import '../../css/p/pb_gkvb_t.css';
import '../../css/y/y3igw-biu.css';
import '../../css/e/eb1-70bqw.css';
import '../../css/r/r03th25yt.css';
import '../../css/a/aqz_m9k1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gdq-31bbj"/><path class="pb_gkvb_t"/><path class="y3igw-biu"/></g><path class="eb1-70bqw"/><path class="r03th25yt"/><path class="aqz_m9k1n"/></g>`,
		"fallback": "fmicon:colorfilter-duotone",
	});
}

export default Component;
