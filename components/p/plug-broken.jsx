import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wogvdqbnu.css';
import '../../css/i/ipdsinmlv.css';
import '../../css/l/l4b4glbap.css';
import '../../css/n/nh-ht0a3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path pathLength="100" class="wogvdqbnu"/><path class="ipdsinmlv"/><path class="l4b4glbap"/><path class="nh-ht0a3d"/></g>`,
		"fallback": "fmicon:plug-broken",
	});
}

export default Component;
