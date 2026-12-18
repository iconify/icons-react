import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/txer5-7hp.css';
import '../../css/a/al0xo0bit.css';
import '../../css/l/lm_hfubcv.css';
import '../../css/h/hs-og91hb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="txer5-7hp"/><path class="al0xo0bit"/><path class="lm_hfubcv"/><path class="hs-og91hb"/></g>`,
		"fallback": "biskit:flower",
	});
}

export default Component;
