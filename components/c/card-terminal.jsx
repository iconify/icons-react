import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gcj-0gbix.css';
import '../../css/s/suthabvlp.css';
import '../../css/q/q29sxv9ws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gcj-0gbix"/><rect class="suthabvlp"/><path class="q29sxv9ws"/></g>`,
		"fallback": "siunta:card-terminal",
	});
}

export default Component;
