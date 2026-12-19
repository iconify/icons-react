import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kbivtob1a.css';
import '../../css/a/ae3eijb6l.css';
import '../../css/d/dc2z60zzb.css';
import '../../css/c/c85j38bfj.css';
import '../../css/k/kpzwsbhme.css';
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
		"content": `<g class="hntgybcog"><path class="kbivtob1a"/><path class="ae3eijb6l"/><path class="dc2z60zzb"/><path class="c85j38bfj"/><path class="kpzwsbhme"/><path class="sib4j742x"/><path class="jipwl4pgn"/></g>`,
		"fallback": "fmicon:sun-fog-broken",
	});
}

export default Component;
