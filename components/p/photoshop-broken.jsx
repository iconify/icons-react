import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xucbutgcp.css';
import '../../css/r/rsdprm9bv.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xucbutgcp"/><path class="rsdprm9bv"/><path class="m5izxujgs"/></g>`,
		"fallback": "fmicon:photoshop-broken",
	});
}

export default Component;
