import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uchtjwnrx.css';
import '../../css/v/vylus6b0q.css';
import '../../css/a/aaakgqotp.css';
import '../../css/y/yoosi5bbj.css';
import '../../css/a/a6mpug0gw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uchtjwnrx"/><circle class="vylus6b0q"/><circle class="aaakgqotp"/><line x1="16" x2="15" y1="11.5" y2="7.75"/><line x1="13.75" x2="16.25" y1="7.75" y2="7.75"/><circle class="yoosi5bbj"/><circle class="a6mpug0gw"/></g>`,
		"fallback": "nodo:quad-bike",
	});
}

export default Component;
