import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b2k5npb9d.css';
import '../../css/f/faxnh5ezr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b2k5npb9d"/><path class="faxnh5ezr"/></g>`,
		"fallback": "fmicon:lovely-broken",
	});
}

export default Component;
