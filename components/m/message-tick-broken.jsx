import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e13nu0vvi.css';
import '../../css/l/lacmed98p.css';
import '../../css/p/pii-icboy.css';
import '../../css/f/flwcoaciz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e13nu0vvi"/><path class="lacmed98p"/><path class="pii-icboy"/><path class="flwcoaciz"/></g>`,
		"fallback": "fmicon:message-tick-broken",
	});
}

export default Component;
