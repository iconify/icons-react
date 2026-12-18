import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fd7yiyb4f.css';
import '../../css/h/hf_fx_50w.css';
import '../../css/g/grnflcvyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fd7yiyb4f"/><path class="hf_fx_50w"/><path class="grnflcvyb"/></g>`,
		"fallback": "biskit:pipette",
	});
}

export default Component;
