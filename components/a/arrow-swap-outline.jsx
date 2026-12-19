import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lzpyg_bcp.css';
import '../../css/r/ro2_ci-5l.css';
import '../../css/b/bk9hqfzif.css';
import '../../css/h/hby1-egiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lzpyg_bcp"/><path class="ro2_ci-5l"/><path class="bk9hqfzif"/><path class="hby1-egiu"/></g>`,
		"fallback": "fmicon:arrow-swap-outline",
	});
}

export default Component;
