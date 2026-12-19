import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nia64bbvq.css';
import '../../css/h/hewjrdbvy.css';
import '../../css/k/k0_u3wkgb.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nia64bbvq"/><path class="hewjrdbvy"/><path class="k0_u3wkgb"/><path class="gj5j6cbpo"/></g>`,
		"fallback": "fmicon:search-status-2",
	});
}

export default Component;
