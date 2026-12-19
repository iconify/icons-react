import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui2b26b5w.css';
import '../../css/k/kpzwsbhme.css';
import '../../css/f/fa9oatbga.css';
import '../../css/s/sib4j742x.css';
import '../../css/j/jipwl4pgn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ui2b26b5w"/><path class="kpzwsbhme"/><path class="fa9oatbga"/><path class="sib4j742x"/><path class="jipwl4pgn"/></g>`,
		"fallback": "fmicon:sun-fog",
	});
}

export default Component;
