import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pglv0okqw.css';
import '../../css/h/h386iwsom.css';
import '../../css/h/hk4ymwbgw.css';
import '../../css/t/tftj_lbtz.css';
import '../../css/q/qzorpmbif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pglv0okqw"/><path class="h386iwsom"/><path class="hk4ymwbgw"/><path class="tftj_lbtz"/><path class="qzorpmbif"/></g>`,
		"fallback": "fmicon:mini-music-sqaure",
	});
}

export default Component;
