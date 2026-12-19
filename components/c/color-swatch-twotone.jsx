import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-n-1qzlv.css';
import '../../css/l/le_y9uf0g.css';
import '../../css/l/lou8h6wur.css';
import '../../css/o/ogh2ycb6p.css';
import '../../css/c/cruwo87sa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m-n-1qzlv"/><path class="le_y9uf0g"/><path class="lou8h6wur"/><path class="ogh2ycb6p"/><path class="cruwo87sa"/></g>`,
		"fallback": "fmicon:color-swatch-twotone",
	});
}

export default Component;
