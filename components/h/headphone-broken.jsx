import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kcq07181f.css';
import '../../css/l/lr_glccft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kcq07181f"/><path class="lr_glccft"/></g>`,
		"fallback": "fmicon:headphone-broken",
	});
}

export default Component;
