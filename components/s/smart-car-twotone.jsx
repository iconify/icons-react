import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uho4pwb5p.css';
import '../../css/h/hsi4seb_v.css';
import '../../css/b/b_9kaxbld.css';
import '../../css/s/sy8zfw2sk.css';
import '../../css/b/bvszh0b6q.css';
import '../../css/s/sztqx_p0i.css';
import '../../css/h/h3ig89bno.css';
import '../../css/r/r2g-ni-dy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uho4pwb5p"/><path class="hsi4seb_v"/><path class="b_9kaxbld"/><path class="sy8zfw2sk"/><path class="bvszh0b6q"/><path class="sztqx_p0i"/><path class="h3ig89bno"/><path class="r2g-ni-dy"/></g>`,
		"fallback": "fmicon:smart-car-twotone",
	});
}

export default Component;
