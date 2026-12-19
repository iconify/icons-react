import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1ayp0dht.css';
import '../../css/i/ih689acdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p1ayp0dht"/><path class="ih689acdm"/></g>`,
		"fallback": "fmicon:grammerly",
	});
}

export default Component;
