import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mfv67omfp.css';
import '../../css/b/b6s7xtb_g.css';
import '../../css/a/a12pv_bgy.css';
import '../../css/g/gimdq7x5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="mfv67omfp wm-k"/><path class="b6s7xtb_g wm-a"/><path class="a12pv_bgy"/><path class="gimdq7x5j"/></g>`,
		"fallback": "withicons-bauhaus:cake-slice",
	});
}

export default Component;
