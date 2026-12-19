import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/e/e19b9jwpa.css';
import '../../css/g/gyck-d8xq.css';
import '../../css/w/wv71sqxpu.css';
import '../../css/m/m56ozq12f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="e19b9jwpa"/><path class="gyck-d8xq"/><path class="wv71sqxpu"/><path class="m56ozq12f"/></g>`,
		"fallback": "fmicon:house-2-outline",
	});
}

export default Component;
