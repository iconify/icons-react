import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ig0qezqdg.css';
import '../../css/f/f2pme4bgo.css';
import '../../css/h/haepsgd6f.css';
import '../../css/t/tsu5327sw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ig0qezqdg"/><path class="f2pme4bgo"/><path class="haepsgd6f"/><path class="tsu5327sw"/></g>`,
		"fallback": "fmicon:reserve-twotone",
	});
}

export default Component;
