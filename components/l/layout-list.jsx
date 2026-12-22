import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/aloe9vdpv.css';
import '../../css/z/zhs978wzp.css';
import '../../css/v/vru5hxbtk.css';
import '../../css/l/lhfyajesd.css';
import '../../css/w/wvb2y3beb.css';
import '../../css/x/xpuf82b8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="aloe9vdpv"/><path class="zhs978wzp"/><path class="vru5hxbtk"/><path class="lhfyajesd"/><path class="wvb2y3beb"/><path class="xpuf82b8l"/></g>`,
		"fallback": "matita:layout-list",
	});
}

export default Component;
