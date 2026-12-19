import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yewczmtil.css';
import '../../css/h/hh-rxrbpt.css';
import '../../css/q/qcxfxcbnl.css';
import '../../css/j/jwwg0ebwi.css';
import '../../css/m/mpxa_552v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yewczmtil"/><path class="hh-rxrbpt"/><path class="qcxfxcbnl"/><path class="jwwg0ebwi"/><path class="mpxa_552v"/></g>`,
		"fallback": "fmicon:format-circle",
	});
}

export default Component;
