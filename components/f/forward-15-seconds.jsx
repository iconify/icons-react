import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bektjwbiv.css';
import '../../css/b/b2t6h0nmy.css';
import '../../css/t/tlsnpek1e.css';
import '../../css/n/nc0pm00kg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bektjwbiv"/><path class="b2t6h0nmy"/><path class="tlsnpek1e"/><path class="nc0pm00kg"/></g>`,
		"fallback": "biskit:forward-15-seconds",
	});
}

export default Component;
