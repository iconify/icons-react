import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0fq00r2i.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/e/eestabm6l.css';
import '../../css/v/vx6j2e8qm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z0fq00r2i"/><path class="i2z-kkbdz"/><path class="eestabm6l"/><path class="vx6j2e8qm"/></g>`,
		"fallback": "biskit:image-download",
	});
}

export default Component;
