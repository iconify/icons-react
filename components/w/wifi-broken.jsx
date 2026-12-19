import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qzmhhx6zz.css';
import '../../css/u/uewxe76or.css';
import '../../css/n/n06ep1wqz.css';
import '../../css/o/otaqn0y-u.css';
import '../../css/j/jo6pj7bdp.css';
import '../../css/g/g_2rfpaoz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qzmhhx6zz"/><path class="uewxe76or"/><path class="n06ep1wqz"/><path class="otaqn0y-u"/><path class="jo6pj7bdp"/><path class="g_2rfpaoz"/></g>`,
		"fallback": "fmicon:wifi-broken",
	});
}

export default Component;
