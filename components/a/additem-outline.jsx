import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ilvi0acyx.css';
import '../../css/h/h91n-5bie.css';
import '../../css/g/gjw4sld6i.css';
import '../../css/t/txgd99mwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ilvi0acyx"/><path class="h91n-5bie"/><path class="gjw4sld6i"/><path class="txgd99mwv"/></g>`,
		"fallback": "fmicon:additem-outline",
	});
}

export default Component;
