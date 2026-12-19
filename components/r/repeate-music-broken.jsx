import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w10b0abvg.css';
import '../../css/l/lzi1sccmr.css';
import '../../css/q/q-5j5nzsq.css';
import '../../css/y/yptscjbqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w10b0abvg"/><path class="lzi1sccmr"/><path class="q-5j5nzsq"/><path class="yptscjbqo"/></g>`,
		"fallback": "fmicon:repeate-music-broken",
	});
}

export default Component;
