import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xpi6bcb_i.css';
import '../../css/p/p_i1p7i0w.css';
import '../../css/z/zc5cdqbps.css';
import '../../css/z/zgg95nato.css';
import '../../css/u/uqm649lxn.css';
import '../../css/l/lj6s13j1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xpi6bcb_i"/><path class="p_i1p7i0w"/><path class="zc5cdqbps"/><path class="zgg95nato"/><path class="uqm649lxn"/><path class="lj6s13j1x"/></g>`,
		"fallback": "fmicon:people-twotone",
	});
}

export default Component;
