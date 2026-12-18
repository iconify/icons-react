import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adfgr2bxf.css';
import '../../css/m/mfo70kbrs.css';
import '../../css/p/pccn61coj.css';
import '../../css/k/k7wys6bwi.css';
import '../../css/h/hjf5fxbdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adfgr2bxf"/><path class="mfo70kbrs"/><path class="pccn61coj"/><path class="k7wys6bwi"/><path class="hjf5fxbdl"/></g>`,
		"fallback": "biskit:stethoscope",
	});
}

export default Component;
