import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gouorhbpk.css';
import '../../css/s/sjnf2lbzb.css';
import '../../css/k/k0ahquc6m.css';
import '../../css/f/ftebvotus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gouorhbpk"/><path class="sjnf2lbzb"/><path class="k0ahquc6m"/><path class="ftebvotus"/></g>`,
		"fallback": "fmicon:electricity-twotone",
	});
}

export default Component;
