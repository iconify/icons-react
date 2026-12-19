import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/re1pusbgh.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/dza1onb6k.css';
import '../../css/s/segu169pg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="re1pusbgh"/><g class="n52mgrb1s"><path class="dza1onb6k"/><path class="segu169pg"/></g></g>`,
		"fallback": "fmicon:lamp-twotone",
	});
}

export default Component;
