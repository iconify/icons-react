import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gv9j3f1ny.css';
import '../../css/b/bfaeoobfb.css';
import '../../css/y/ymq4gtb0t.css';
import '../../css/g/gyar64b7d.css';
import '../../css/s/ss8v7ubly.css';
import '../../css/h/hxg96gbci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gv9j3f1ny"/><path class="bfaeoobfb"/><path class="ymq4gtb0t"/><path class="gyar64b7d"/><path class="ss8v7ubly"/><path class="hxg96gbci"/></g>`,
		"fallback": "fmicon:video-tick-outline",
	});
}

export default Component;
