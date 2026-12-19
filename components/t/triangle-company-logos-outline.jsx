import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v_3fqw2bz.css';
import '../../css/l/la-0hvz6v.css';
import '../../css/r/rfc99bboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v_3fqw2bz"/><path class="la-0hvz6v"/><path class="rfc99bboi"/></g>`,
		"fallback": "fmicon:triangle-company-logos-outline",
	});
}

export default Component;
