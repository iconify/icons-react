import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3tfl8wit.css';
import '../../css/a/a5vjyt5_e.css';
import '../../css/r/r-7vfe2by.css';
import '../../css/v/v6gj7fbjk.css';
import '../../css/w/w2kxx7bko.css';
import '../../css/o/o4_5-ju6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l3tfl8wit"/><path class="a5vjyt5_e"/><path class="r-7vfe2by"/><path class="v6gj7fbjk"/><path class="w2kxx7bko"/><path class="o4_5-ju6b"/></g>`,
		"fallback": "fmicon:wallet-remove-twotone",
	});
}

export default Component;
