import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/upjo_sbym.css';
import '../../css/c/csfi96wof.css';
import '../../css/x/xluo1acwd.css';
import '../../css/r/rzkjfnbpj.css';
import '../../css/t/tgwawzbmz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="upjo_sbym"/><path class="csfi96wof"/><path class="xluo1acwd"/><path class="rzkjfnbpj"/><path class="tgwawzbmz"/></g>`,
		"fallback": "fmicon:3d-rotate-outline",
	});
}

export default Component;
