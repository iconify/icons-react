import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p6wa3hbsn.css';
import '../../css/g/g8ga7hjqg.css';
import '../../css/g/gtwzobgua.css';
import '../../css/l/lll41t_iz.css';
import '../../css/y/y5s0m6bdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p6wa3hbsn"/><path class="g8ga7hjqg"/><path class="gtwzobgua"/><path class="lll41t_iz"/><path class="y5s0m6bdt"/></g>`,
		"fallback": "fmicon:ram-2",
	});
}

export default Component;
