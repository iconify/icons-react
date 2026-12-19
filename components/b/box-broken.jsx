import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ep7boz.css';
import '../../css/a/adm5quhcn.css';
import '../../css/y/y1wly5bcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s30ep7boz"/><path class="adm5quhcn"/><path class="y1wly5bcr"/></g>`,
		"fallback": "fmicon:box-broken",
	});
}

export default Component;
