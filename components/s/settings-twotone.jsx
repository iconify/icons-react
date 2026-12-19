import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3b1xccpd.css';
import '../../css/w/wm7i4wbqb.css';
import '../../css/a/a9bi9nfbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u3b1xccpd"/><path class="wm7i4wbqb"/><path class="a9bi9nfbc"/></g>`,
		"fallback": "fmicon:settings-twotone",
	});
}

export default Component;
