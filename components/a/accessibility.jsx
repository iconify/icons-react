import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/g/gfvz0bb5e.css';
import '../../css/o/oqewvkz4u.css';
import '../../css/s/sxrfn7gpe.css';
import '../../css/t/tvyj1ac9r.css';
import '../../css/i/iu3_fibdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciskmib3d"/><path class="gfvz0bb5e"/><path class="oqewvkz4u"/><path class="sxrfn7gpe"/><path class="tvyj1ac9r"/><path class="iu3_fibdz"/></g>`,
		"fallback": "biskit:accessibility",
	});
}

export default Component;
