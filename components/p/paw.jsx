import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgsfqgb9j.css';
import '../../css/z/z-isw8bgc.css';
import '../../css/n/nzjzyobpt.css';
import '../../css/x/xbqi-7b_j.css';
import '../../css/i/iol4qtggu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qgsfqgb9j"/><path class="z-isw8bgc"/><path class="nzjzyobpt"/><path class="xbqi-7b_j"/><path class="iol4qtggu"/></g>`,
		"fallback": "biskit:paw",
	});
}

export default Component;
