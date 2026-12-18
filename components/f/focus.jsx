import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rd_xfgb2m.css';
import '../../css/m/m64ff0zeb.css';
import '../../css/w/wiaowcbax.css';
import '../../css/f/fl436lbeu.css';
import '../../css/t/ts9lt6bnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rd_xfgb2m"/><path class="m64ff0zeb"/><path class="wiaowcbax"/><path class="fl436lbeu"/><path class="ts9lt6bnb"/></g>`,
		"fallback": "biskit:focus",
	});
}

export default Component;
