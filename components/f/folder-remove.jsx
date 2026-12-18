import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gd_jwtsda.css';
import '../../css/b/bn2z29b7e.css';
import '../../css/k/kg9uhxr2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gd_jwtsda"/><path class="bn2z29b7e"/><path class="kg9uhxr2e"/></g>`,
		"fallback": "biskit:folder-remove",
	});
}

export default Component;
