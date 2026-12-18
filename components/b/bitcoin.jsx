import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w400lrw8b.css';
import '../../css/p/pzgu3-bdh.css';
import '../../css/m/mjxts6kgm.css';
import '../../css/z/z55idfbcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w400lrw8b"/><path class="pzgu3-bdh"/><path class="mjxts6kgm"/><path class="z55idfbcv"/></g>`,
		"fallback": "biskit:bitcoin",
	});
}

export default Component;
