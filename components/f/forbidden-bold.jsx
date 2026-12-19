import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fvtjlhbco.css';
import '../../css/t/thueji90i.css';
import '../../css/k/kdkuufeip.css';
import '../../css/x/xua_lnbnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fvtjlhbco"/><path class="thueji90i"/><path class="kdkuufeip"/><path class="xua_lnbnb"/></g>`,
		"fallback": "fmicon:forbidden-bold",
	});
}

export default Component;
