import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hzo300btg.css';
import '../../css/y/yukgyyblv.css';
import '../../css/z/zwpmbxwgr.css';
import '../../css/o/ouucciodx.css';
import '../../css/h/h5vbyi45t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hzo300btg"/><path class="yukgyyblv"/><path class="zwpmbxwgr"/><path class="ouucciodx"/><path class="h5vbyi45t"/></g>`,
		"fallback": "fmicon:card-tick-2-twotone",
	});
}

export default Component;
