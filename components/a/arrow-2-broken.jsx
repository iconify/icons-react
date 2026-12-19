import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycos_vjzj.css';
import '../../css/t/t8whoqblk.css';
import '../../css/j/jnmexowau.css';
import '../../css/v/vrnlm_zal.css';
import '../../css/p/pdm6yr6ue.css';
import '../../css/b/b7yto8bju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ycos_vjzj"/><path class="t8whoqblk"/><path class="jnmexowau"/><path class="vrnlm_zal"/><path class="pdm6yr6ue"/><path class="b7yto8bju"/></g>`,
		"fallback": "fmicon:arrow-2-broken",
	});
}

export default Component;
