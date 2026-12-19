import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zmnibgbbz.css';
import '../../css/r/rhhixjmuo.css';
import '../../css/v/v_fecmbdh.css';
import '../../css/h/hoyuscc7w.css';
import '../../css/z/zw-06gb3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zmnibgbbz"/><path class="rhhixjmuo"/><path class="v_fecmbdh"/><path class="hoyuscc7w"/><path class="zw-06gb3d"/></g>`,
		"fallback": "fmicon:play-remove-outline",
	});
}

export default Component;
