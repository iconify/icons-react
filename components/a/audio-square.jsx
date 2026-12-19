import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2cmpqgbf.css';
import '../../css/l/l4177xb0m.css';
import '../../css/k/krh40xbpk.css';
import '../../css/o/o3kwu0bas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v2cmpqgbf"/><path class="l4177xb0m"/><path class="krh40xbpk"/><path class="o3kwu0bas"/></g>`,
		"fallback": "fmicon:audio-square",
	});
}

export default Component;
