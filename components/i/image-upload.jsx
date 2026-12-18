import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0fq00r2i.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/g/gv92_2bvl.css';
import '../../css/w/wp320gbyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z0fq00r2i"/><path class="i2z-kkbdz"/><path class="gv92_2bvl"/><path class="wp320gbyb"/></g>`,
		"fallback": "biskit:image-upload",
	});
}

export default Component;
