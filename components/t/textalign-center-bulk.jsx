import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lve9hubbw.css';
import '../../css/c/cg_s3jb-r.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/f/fqo4_xbmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lve9hubbw"/><path class="cg_s3jb-r"/><path class="p5yhjj79m"/><path class="fqo4_xbmx"/></g>`,
		"fallback": "fmicon:textalign-center-bulk",
	});
}

export default Component;
