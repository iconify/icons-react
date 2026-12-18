import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0-8mhbla.css';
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
		"content": `<g class="hntgybcog"><path class="z0-8mhbla"/><path class="tlsnpek1e"/><path class="nc0pm00kg"/></g>`,
		"fallback": "biskit:forward-5-seconds",
	});
}

export default Component;
