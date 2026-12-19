import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/onb2m-b8j.css';
import '../../css/y/yeey8bbrm.css';
import '../../css/k/k0q97i18w.css';
import '../../css/e/epptkhvcx.css';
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
		"content": `<g class="cuyn6tgcc"><path class="onb2m-b8j"/><path class="yeey8bbrm"/><path class="k0q97i18w"/><path class="epptkhvcx"/><path class="rzkjfnbpj"/><path class="tgwawzbmz"/></g>`,
		"fallback": "fmicon:convert-card-outline",
	});
}

export default Component;
