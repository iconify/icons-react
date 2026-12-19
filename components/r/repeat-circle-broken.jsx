import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cxo9fmbvz.css';
import '../../css/z/znx94pand.css';
import '../../css/c/cydfejb-q.css';
import '../../css/f/fv7asiysk.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cxo9fmbvz"/><path class="znx94pand"/><path class="cydfejb-q"/><path class="fv7asiysk"/><path class="z-tmt_byv"/></g>`,
		"fallback": "fmicon:repeat-circle-broken",
	});
}

export default Component;
