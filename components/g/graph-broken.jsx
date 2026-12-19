import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gdlu72wgk.css';
import '../../css/u/u-nla-rff.css';
import '../../css/o/o7hjfebos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gdlu72wgk"/><path class="u-nla-rff"/><path class="o7hjfebos"/></g>`,
		"fallback": "fmicon:graph-broken",
	});
}

export default Component;
