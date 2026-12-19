import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tve3fcctu.css';
import '../../css/l/ltg2j1m6z.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tve3fcctu"/><path class="ltg2j1m6z"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:star-slash-twotone",
	});
}

export default Component;
