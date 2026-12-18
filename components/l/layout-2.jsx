import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gav5qgbxp.css';
import '../../css/e/eel6g964r.css';
import '../../css/j/jrmcfu9hb.css';
import '../../css/x/xauw-pb5i.css';
import '../../css/v/vj9zj9bjj.css';
import '../../css/r/rriqf1b1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gav5qgbxp"/><path class="eel6g964r"/><path class="jrmcfu9hb"/><path class="xauw-pb5i"/><path class="vj9zj9bjj"/><path class="rriqf1b1t"/></g>`,
		"fallback": "biskit:layout-2",
	});
}

export default Component;
