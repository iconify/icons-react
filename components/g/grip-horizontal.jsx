import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gn07din0d.css';
import '../../css/m/mze-bqfuu.css';
import '../../css/z/zck52msyi.css';
import '../../css/f/fi28h1bqy.css';
import '../../css/o/ofev1rt6x.css';
import '../../css/v/vwru-p0yt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gn07din0d"/><path class="mze-bqfuu"/><path class="zck52msyi"/><path class="fi28h1bqy"/><path class="ofev1rt6x"/><path class="vwru-p0yt"/></g>`,
		"fallback": "kubai-line:grip-horizontal",
	});
}

export default Component;
