import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/z/z068zgbfi.css';
import '../../css/u/uovdrzbeb.css';
import '../../css/x/xtc8shbfg.css';
import '../../css/m/myui5_4vr.css';
import '../../css/e/ehojlyy6l.css';
import '../../css/z/zul9tq6wu.css';
import '../../css/k/ku8fucbxw.css';
import '../../css/r/rzwyp15fw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="z068zgbfi"/><path class="uovdrzbeb"/><path class="xtc8shbfg"/><path class="myui5_4vr"/><path class="ehojlyy6l"/><path class="zul9tq6wu"/><path class="ku8fucbxw"/><path class="rzwyp15fw"/></g>`,
		"fallback": "fmicon:calendar-remove-broken",
	});
}

export default Component;
