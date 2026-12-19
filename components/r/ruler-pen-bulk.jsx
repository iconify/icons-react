import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xcgck7kxj.css';
import '../../css/h/hap75cb2i.css';
import '../../css/h/h95jxyb3m.css';
import '../../css/u/ugl1qbbti.css';
import '../../css/x/xfw0a83ce.css';
import '../../css/z/z6s9edchi.css';
import '../../css/c/c93pd5bfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xcgck7kxj"/><path class="hap75cb2i"/><path class="h95jxyb3m"/><path class="ugl1qbbti"/><path class="xfw0a83ce"/><path class="z6s9edchi"/><path class="c93pd5bfb"/></g>`,
		"fallback": "fmicon:ruler-pen-bulk",
	});
}

export default Component;
