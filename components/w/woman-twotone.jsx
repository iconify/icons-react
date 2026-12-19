import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z8-u1gb2e.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/v/v5-pzcb9j.css';
import '../../css/e/erekrcbav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z8-u1gb2e"/><g class="n52mgrb1s"><path class="v5-pzcb9j"/><path class="erekrcbav"/></g></g>`,
		"fallback": "fmicon:woman-twotone",
	});
}

export default Component;
