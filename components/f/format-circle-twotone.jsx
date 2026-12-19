import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yewczmtil.css';
import '../../css/h/hh-rxrbpt.css';
import '../../css/q/qcxfxcbnl.css';
import '../../css/j/jwwg0ebwi.css';
import '../../css/h/hbs2ewe5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yewczmtil"/><path class="hh-rxrbpt"/><path class="qcxfxcbnl"/><path class="jwwg0ebwi"/><path class="hbs2ewe5y"/></g>`,
		"fallback": "fmicon:format-circle-twotone",
	});
}

export default Component;
