import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/a/al9h_fbyf.css';
import '../../css/y/ywfoa-b7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsrhfac5n"/><path class="al9h_fbyf"/><path class="ywfoa-b7j"/></g>`,
		"fallback": "fmicon:archive-slash-twotone",
	});
}

export default Component;
