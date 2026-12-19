import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cfo38mbtx.css';
import '../../css/y/yszh21hre.css';
import '../../css/l/li9vc4b0i.css';
import '../../css/q/q6yonubkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cfo38mbtx"/><path class="yszh21hre"/><path class="li9vc4b0i"/><path class="q6yonubkm"/></g>`,
		"fallback": "fmicon:save-remove-broken",
	});
}

export default Component;
