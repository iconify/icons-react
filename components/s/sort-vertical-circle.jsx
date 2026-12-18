import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/i/i_bv6-boj.css';
import '../../css/f/fo_vbgbmo.css';
import '../../css/m/mv4uvtbcm.css';
import '../../css/t/tl9ot-bao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="i_bv6-boj"/><path class="fo_vbgbmo"/><path class="mv4uvtbcm"/><path class="tl9ot-bao"/></g>`,
		"fallback": "biskit:sort-vertical-circle",
	});
}

export default Component;
