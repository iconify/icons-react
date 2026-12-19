import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lnmy3ubve.css';
import '../../css/c/cgo5e-bwh.css';
import '../../css/g/gre1xx5ji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lnmy3ubve"/><path class="cgo5e-bwh"/><path class="gre1xx5ji"/></g>`,
		"fallback": "fmicon:minus-square-broken",
	});
}

export default Component;
