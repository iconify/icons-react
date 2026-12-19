import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/v/vf6begccg.css';
import '../../css/m/ms63jubmt.css';
import '../../css/z/z0ru7bc-f.css';
import '../../css/d/d5n2djbfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="vf6begccg"/><path class="ms63jubmt"/><path class="z0ru7bc-f"/><path class="d5n2djbfv"/></g>`,
		"fallback": "fmicon:bill-twotone",
	});
}

export default Component;
