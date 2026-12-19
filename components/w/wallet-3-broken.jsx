import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f52rwqbnh.css';
import '../../css/o/odblv1a0w.css';
import '../../css/o/o9_k6b4qz.css';
import '../../css/g/gy6robbwa.css';
import '../../css/q/qgwaaqqva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f52rwqbnh"/><path class="odblv1a0w"/><path class="o9_k6b4qz"/><path class="gy6robbwa"/><path class="qgwaaqqva"/></g>`,
		"fallback": "fmicon:wallet-3-broken",
	});
}

export default Component;
