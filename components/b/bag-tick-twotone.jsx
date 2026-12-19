import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/v/vymk7ebka.css';
import '../../css/w/wq7kv0bzn.css';
import '../../css/l/ljw58rblo.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/d/dk7ma5pkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><g class="q6jngzbaq"><path class="vymk7ebka"/><path class="wq7kv0bzn"/><path class="ljw58rblo"/></g><path class="g6vr5tzqg"/><path class="dk7ma5pkz"/></g>`,
		"fallback": "fmicon:bag-tick-twotone",
	});
}

export default Component;
