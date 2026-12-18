import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wiltjc59h.css';
import '../../css/g/g4xzoroef.css';
import '../../css/p/pfvnppqhm.css';
import '../../css/i/iq37hliqn.css';
import '../../css/g/gys81z2fm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wiltjc59h"/><path class="g4xzoroef"/><path class="pfvnppqhm"/><path class="iq37hliqn"/><path class="gys81z2fm"/></g>`,
		"fallback": "biskit:rocket",
	});
}

export default Component;
