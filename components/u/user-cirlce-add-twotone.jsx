import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mzjz5acht.css';
import '../../css/b/b2_6u7qiw.css';
import '../../css/r/rz3qc1s7r.css';
import '../../css/o/o76dt8kkm.css';
import '../../css/t/tuxjg97hh.css';
import '../../css/x/xlt9yabid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mzjz5acht"/><path class="b2_6u7qiw"/><path class="rz3qc1s7r"/><path class="o76dt8kkm"/><path class="tuxjg97hh"/><path class="xlt9yabid"/></g>`,
		"fallback": "fmicon:user-cirlce-add-twotone",
	});
}

export default Component;
