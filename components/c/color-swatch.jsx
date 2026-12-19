import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-n-1qzlv.css';
import '../../css/w/wz0l1_bbs.css';
import '../../css/l/lou8h6wur.css';
import '../../css/o/ogh2ycb6p.css';
import '../../css/r/rp-9x7coi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m-n-1qzlv"/><path class="wz0l1_bbs"/><path class="lou8h6wur"/><path class="ogh2ycb6p"/><path class="rp-9x7coi"/></g>`,
		"fallback": "fmicon:color-swatch",
	});
}

export default Component;
