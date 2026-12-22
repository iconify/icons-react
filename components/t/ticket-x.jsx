import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jyo3nwb7g.css';
import '../../css/y/yooj-wpei.css';
import '../../css/i/i5vehcjtu.css';
import '../../css/d/dy2_83b2j.css';
import '../../css/z/zfboznbja.css';
import '../../css/s/s5feobcqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jyo3nwb7g"/><path class="yooj-wpei"/><path class="i5vehcjtu"/><path class="dy2_83b2j"/><path class="zfboznbja"/><path class="s5feobcqs"/></g>`,
		"fallback": "matita:ticket-x",
	});
}

export default Component;
