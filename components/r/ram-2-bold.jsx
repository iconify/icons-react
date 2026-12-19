import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bfy9gac_p.css';
import '../../css/t/ty_bd8bem.css';
import '../../css/h/hcwc1ybes.css';
import '../../css/f/fn4c727-b.css';
import '../../css/v/vsay-ebyc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bfy9gac_p"/><path class="ty_bd8bem"/><path class="hcwc1ybes"/><path class="fn4c727-b"/><path class="vsay-ebyc"/></g>`,
		"fallback": "fmicon:ram-2-bold",
	});
}

export default Component;
