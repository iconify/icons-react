import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/bm91pacza.css';
import '../../css/n/nz6_-8zoj.css';
import '../../css/b/bxjv56brc.css';
import '../../css/z/zuk1gyb6g.css';
import '../../css/l/lrg-fdc4r.css';
import '../../css/u/uqhmd6bht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="bm91pacza wm-deco"/><path class="nz6_-8zoj wm-deco"/><path class="bxjv56brc wm-deco"/><path class="wm-k zuk1gyb6g"/><path class="lrg-fdc4r wm-a"/><path class="uqhmd6bht wm-a"/></g>`,
		"fallback": "withicons:chart-bubble-blueprint",
	});
}

export default Component;
