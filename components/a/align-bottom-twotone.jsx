import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/joz7b5quj.css';
import '../../css/g/gkles7-9j.css';
import '../../css/s/snpzmv6mr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="joz7b5quj"/><path class="gkles7-9j"/><path class="snpzmv6mr"/></g>`,
		"fallback": "fmicon:align-bottom-twotone",
	});
}

export default Component;
