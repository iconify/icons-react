import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1h4gac-o.css';
import '../../css/d/d_ycp4b-s.css';
import '../../css/d/d05lbdbqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k1h4gac-o"/><path class="d_ycp4b-s"/><path class="k1h4gac-o"/><path class="d05lbdbqk"/></g>`,
		"fallback": "fmicon:sidebar-bottom-broken",
	});
}

export default Component;
