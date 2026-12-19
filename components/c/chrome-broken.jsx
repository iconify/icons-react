import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/ptmyzmtfe.css';
import '../../css/w/we_qcx-bt.css';
import '../../css/r/ri2porsgb.css';
import '../../css/c/cb5rhkgto.css';
import '../../css/e/e-1gc11na.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ptmyzmtfe"/><path class="we_qcx-bt"/><path class="ri2porsgb"/><path class="cb5rhkgto"/><path class="e-1gc11na"/></g>`,
		"fallback": "fmicon:chrome-broken",
	});
}

export default Component;
