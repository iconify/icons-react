import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ec3njib3v.css';
import '../../css/h/hccnqpb_i.css';
import '../../css/a/ajrnkub9r.css';
import '../../css/z/zteixtbfd.css';
import '../../css/e/etlo0rxhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ec3njib3v"/><path class="hccnqpb_i"/><path class="ajrnkub9r"/><path class="zteixtbfd"/><path class="etlo0rxhe"/></g>`,
		"fallback": "fmicon:google-play-outline",
	});
}

export default Component;
