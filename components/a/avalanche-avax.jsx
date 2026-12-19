import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/r/r3ugafbix.css';
import '../../css/b/b2_ii_b8f.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="r3ugafbix"/><path class="b2_ii_b8f"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:avalanche-avax",
	});
}

export default Component;
