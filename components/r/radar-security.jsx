import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1_1ghp_l.css';
import '../../css/o/oh4mirbli.css';
import '../../css/o/o77615sih.css';
import '../../css/p/pttysqb4g.css';
import '../../css/y/yvktv7kuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u1_1ghp_l"/><path class="oh4mirbli"/><path class="o77615sih"/><path class="pttysqb4g"/><path class="yvktv7kuk"/></g>`,
		"fallback": "fmicon:radar-security",
	});
}

export default Component;
