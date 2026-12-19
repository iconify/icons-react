import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yiks8rbky.css';
import '../../css/a/a5pp61bfx.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';
import '../../css/g/g7y52kf4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yiks8rbky"/><path class="a5pp61bfx"/><path class="dmnwtybho"/><path class="jkpt-f00q"/><path class="g7y52kf4a"/></g>`,
		"fallback": "fmicon:card-coin-twotone",
	});
}

export default Component;
