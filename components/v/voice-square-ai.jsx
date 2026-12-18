import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kq24cbcdv.css';
import '../../css/d/d4jw7pbqm.css';
import '../../css/d/d4pkxbvmj.css';
import '../../css/f/fa2fa2nxv.css';
import '../../css/z/z-s4pu6yz.css';
import '../../css/a/adji7pbdk.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kq24cbcdv"/><path class="d4jw7pbqm"/><path class="d4pkxbvmj"/><path class="fa2fa2nxv"/><path class="z-s4pu6yz"/><path class="adji7pbdk"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:voice-square-ai",
	});
}

export default Component;
