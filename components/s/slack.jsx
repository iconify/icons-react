import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lq_g3obgj.css';
import '../../css/d/d5it8dbch.css';
import '../../css/j/jnhszkb_w.css';
import '../../css/m/mf4cfybrz.css';
import '../../css/m/m9z3qsbht.css';
import '../../css/h/hoff9tfrf.css';
import '../../css/v/vjbq44z_e.css';
import '../../css/r/rb_7d2iqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lq_g3obgj"/><path class="d5it8dbch"/><path class="jnhszkb_w"/><path class="mf4cfybrz"/><path class="m9z3qsbht"/><path class="hoff9tfrf"/><path class="vjbq44z_e"/><path class="rb_7d2iqk"/>`,
		"fallback": "pikaicons:slack",
	});
}

export default Component;
