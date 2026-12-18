import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/u/u_n1pgzkl.css';
import '../../css/u/uwzuyzbwn.css';
import '../../css/w/w3kz4f0dz.css';
import '../../css/b/br2u1pbth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="u_n1pgzkl"/><path class="uwzuyzbwn"/><path class="w3kz4f0dz"/><path class="br2u1pbth"/></g>`,
		"fallback": "biskit:music-square",
	});
}

export default Component;
