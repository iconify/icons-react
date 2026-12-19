import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ka95_bcvx.css';
import '../../css/u/u3b1xccpd.css';
import '../../css/u/uwto17c7j.css';
import '../../css/d/d29o6hbmr.css';
import '../../css/x/x91f81bzc.css';
import '../../css/m/m59mttb0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ka95_bcvx"/><path class="u3b1xccpd"/><path class="uwto17c7j"/><path class="d29o6hbmr"/><path class="x91f81bzc"/><path class="m59mttb0i"/></g>`,
		"fallback": "fmicon:lifebuoy-twotone",
	});
}

export default Component;
