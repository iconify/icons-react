import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wdb-worim.css';
import '../../css/s/sn-gk9bwy.css';
import '../../css/l/leknxubdp.css';
import '../../css/j/jiz088uun.css';
import '../../css/j/jqt0b1b4u.css';
import '../../css/l/l1babthtl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wdb-worim"/><path class="sn-gk9bwy"/><path class="leknxubdp"/><path class="jiz088uun"/><path class="jqt0b1b4u"/><path class="l1babthtl"/></g>`,
		"fallback": "biskit:sliders-vertical",
	});
}

export default Component;
