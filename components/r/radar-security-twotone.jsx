import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/axoimmbrt.css';
import '../../css/o/oh4mirbli.css';
import '../../css/o/o77615sih.css';
import '../../css/r/r05sl3b2b.css';
import '../../css/k/kogwo5buu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="axoimmbrt"/><path class="oh4mirbli"/><path class="o77615sih"/><path class="r05sl3b2b"/><path class="kogwo5buu"/></g>`,
		"fallback": "fmicon:radar-security-twotone",
	});
}

export default Component;
