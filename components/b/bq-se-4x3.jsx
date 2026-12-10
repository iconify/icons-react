import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yt3bwdbiv.css';
import '../../css/k/kxqwtwojb.css';
import '../../css/b/bc5sl4b_x.css';
import '../../css/h/hg75h3iuc.css';
import '../../css/v/vpo65fbvx.css';
import '../../css/b/bm5q7-biq.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yt3bwdbiv"/><path class="kxqwtwojb"/><path class="bc5sl4b_x"/><path class="hg75h3iuc"/><path class="vpo65fbvx"/><path class="bm5q7-biq"/>`,
		"fallback": "flag:bq-se-4x3",
	});
}

export default Component;
