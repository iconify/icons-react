import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/blynrkbcr.css';
import '../../css/w/wdz0exblv.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="blynrkbcr"/><path class="wdz0exblv"/><path class="dmnwtybho"/><path class="jkpt-f00q"/></g>`,
		"fallback": "fmicon:convertshape-twotone",
	});
}

export default Component;
