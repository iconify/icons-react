import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/clmsnvj1t.css';
import '../../css/a/ag8zkxaon.css';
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
		"content": `<g class="hntgybcog"><path class="clmsnvj1t"/><path class="ag8zkxaon"/><path class="tlsnpek1e"/><path class="nc0pm00kg"/></g>`,
		"fallback": "biskit:forward-10-seconds",
	});
}

export default Component;
