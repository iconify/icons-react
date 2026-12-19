import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/u/u2n9ln55u.css';
import '../../css/t/tntvwfp3l.css';
import '../../css/s/s9dnoabzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vz3t3ybuh"/><path class="u2n9ln55u"/><path class="tntvwfp3l"/><path class="s9dnoabzy"/></g>`,
		"fallback": "fmicon:note-2-school-learning-twotone",
	});
}

export default Component;
